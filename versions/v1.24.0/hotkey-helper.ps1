param(
  [int]$Mods = 1,
  [int]$Vk = 32,
  [string]$QuickFile = ''
)

$ErrorActionPreference = 'Stop'
Add-Type -AssemblyName System.Windows.Forms
Add-Type -AssemblyName System.Drawing

$code = @'
using System;
using System.Drawing;
using System.Drawing.Drawing2D;
using System.IO;
using System.Runtime.InteropServices;
using System.Text;
using System.Windows.Forms;

public class DshQuickForm : Form
{
    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool RegisterHotKey(IntPtr hWnd, int id, uint fsModifiers, uint vk);
    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool UnregisterHotKey(IntPtr hWnd, int id);
    [DllImport("user32.dll")]
    private static extern bool SetForegroundWindow(IntPtr hWnd);
    [DllImport("user32.dll")]
    private static extern short GetAsyncKeyState(int vKey);
    [DllImport("user32.dll", SetLastError = true)]
    private static extern IntPtr SetWindowsHookEx(int idHook, LowLevelKeyboardProc lpfn, IntPtr hMod, uint dwThreadId);
    [DllImport("user32.dll", SetLastError = true)]
    private static extern bool UnhookWindowsHookEx(IntPtr hhk);
    [DllImport("user32.dll")]
    private static extern IntPtr CallNextHookEx(IntPtr hhk, int nCode, IntPtr wParam, IntPtr lParam);
    [DllImport("kernel32.dll", CharSet = CharSet.Unicode)]
    private static extern IntPtr GetModuleHandle(string lpModuleName);
    [DllImport("user32.dll")]
    private static extern IntPtr GetForegroundWindow();
    [DllImport("user32.dll")]
    private static extern uint GetWindowThreadProcessId(IntPtr hWnd, out uint processId);
    [DllImport("user32.dll")]
    private static extern bool AttachThreadInput(uint idAttach, uint idAttachTo, bool fAttach);
    [DllImport("user32.dll")]
    private static extern bool BringWindowToTop(IntPtr hWnd);
    [DllImport("user32.dll")]
    private static extern IntPtr SetFocus(IntPtr hWnd);
    [DllImport("user32.dll")]
    private static extern bool ShowWindow(IntPtr hWnd, int nCmdShow);
    [DllImport("kernel32.dll")]
    private static extern uint GetCurrentThreadId();

    private delegate IntPtr LowLevelKeyboardProc(int nCode, IntPtr wParam, IntPtr lParam);
    [StructLayout(LayoutKind.Sequential)]
    private struct KBDLLHOOKSTRUCT { public uint vkCode; public uint scanCode; public uint flags; public uint time; public IntPtr dwExtraInfo; }

    private const int HotkeyId = 0x4D53;
    private readonly uint _mods;
    private readonly uint _vk;
    private readonly string _quickFile;
    private readonly string _accentFile;
    private readonly TextBox _box;
    private readonly Label _placeholder;
    private readonly Label _hint;
    private Color _accentHex = Color.FromArgb(133, 206, 209);
    private Color _accentInk = Color.FromArgb(27, 138, 146);
    private Color _accent2 = Color.FromArgb(159, 168, 255);
    private Color _accent3 = Color.FromArgb(255, 183, 201);
    private IntPtr _hookId = IntPtr.Zero;
    private LowLevelKeyboardProc _hookProc;
    private bool _swallowUp;
    private DateTime _shownAt = DateTime.MinValue;
    private DateTime _typingUntil = DateTime.MinValue;
    private readonly Timer _animTimer;
    private readonly Timer _fadeTimer;
    private DateTime _fadeStart = DateTime.MinValue;
    private bool _sendHover;
    private bool _sendPressed;
    private bool _pressActive;
    private bool _dragging;
    private DateTime _pressStarted = DateTime.MinValue;
    private Point _dragStartCursor = Point.Empty;
    private Point _dragStartWindow = Point.Empty;

    private static readonly Rectangle SendRect = new Rectangle(556, 72, 42, 42);

    public DshQuickForm(uint mods, uint vk, string quickFile)
    {
        _mods = mods;
        _vk = vk;
        _quickFile = quickFile;
        _accentFile = Path.Combine(Path.GetDirectoryName(quickFile), "accent.json");
        FormBorderStyle = FormBorderStyle.None;
        ShowInTaskbar = false;
        StartPosition = FormStartPosition.Manual;
        TopMost = true;
        KeyPreview = true;
        BackColor = Color.FromArgb(252, 251, 254);
        ClientSize = new Size(620, 128);
        DoubleBuffered = true;
        AllowTransparency = true;

        _box = new TextBox();
        _box.BorderStyle = BorderStyle.None;
        _box.Multiline = true;
        _box.AcceptsReturn = true;
        _box.ScrollBars = ScrollBars.None;
        _box.Font = new Font("Microsoft YaHei UI", 12.5f);
        _box.ForeColor = Color.FromArgb(28, 32, 40);
        _box.BackColor = BackColor;
        _box.Bounds = new Rectangle(24, 18, 380, 50);
        _box.KeyDown += BoxKeyDown;
        Controls.Add(_box);

        _placeholder = new Label();
        _placeholder.Text = "\u53d1\u6d88\u606f\u6216\u521b\u5efa\u4efb\u52a1\uff0c/ \u8c03\u7528\u6307\u4ee4\uff0c@ \u6587\u4ef6\u6216\u5bf9\u8bdd";
        _placeholder.Font = new Font("Microsoft YaHei UI", 12.5f);
        _placeholder.ForeColor = Color.FromArgb(160, 168, 180);
        _placeholder.BackColor = BackColor;
        _placeholder.AutoSize = true;
        _placeholder.Location = new Point(26, 24);
        _placeholder.Cursor = Cursors.IBeam;
        _placeholder.Click += delegate { _box.Focus(); };
        Controls.Add(_placeholder);
        _placeholder.BringToFront();
        _box.TextChanged += delegate {
            _placeholder.Visible = _box.Text.Length == 0;
            if (_box.Text.Length > 0) _typingUntil = DateTime.UtcNow.AddMilliseconds(900);
        };

        _hint = new Label();
        _hint.Text = "Enter \u53d1\u9001 \u00b7 Esc \u5173\u95ed \u00b7 Shift+Enter \u6362\u884c \u00b7 \u957f\u6309\u62d6\u52a8";
        _hint.ForeColor = Color.FromArgb(142, 150, 163);
        _hint.BackColor = BackColor;
        _hint.Font = new Font("Microsoft YaHei UI", 8.5f);
        _hint.AutoSize = true;
        _hint.Location = new Point(28, 98);
        Controls.Add(_hint);

        KeyDown += delegate (object s, KeyEventArgs e) {
            if (e.KeyCode == Keys.Escape) { e.SuppressKeyPress = true; BeginFadeOut(); }
        };
        _animTimer = new Timer();
        _animTimer.Interval = 33;
        _animTimer.Tick += delegate { if (Visible) Invalidate(); };
        _fadeTimer = new Timer();
        _fadeTimer.Interval = 16;
        _fadeTimer.Tick += delegate {
            double ratio = (DateTime.UtcNow - _fadeStart).TotalMilliseconds / 180.0;
            if (ratio >= 1)
            {
                _fadeTimer.Stop();
                Hide();
                Opacity = 1.0;
            }
            else
            {
                Opacity = 1.0 - ratio;
            }
        };
        WireDrag(this);
        WireDrag(_placeholder);
        WireDrag(_hint);
        _box.MouseMove += delegate { if (_sendHover) { _sendHover = false; Invalidate(); } };
        MouseLeave += delegate { if (_sendHover) { _sendHover = false; Invalidate(); } };
        LoadAccent();
    }

    protected override void OnHandleCreated(EventArgs e)
    {
        base.OnHandleCreated(e);
        using (GraphicsPath path = Rounded(new Rectangle(0, 0, Width, Height), 28))
            Region = new Region(path);
        bool registered = RegisterHotKey(Handle, HotkeyId, _mods | 0x4000, _vk);
        InstallHook();
        if (_hookId == IntPtr.Zero && !registered)
        {
            Console.WriteLine("FAIL");
            Application.Exit();
            return;
        }
        Console.WriteLine("OK");
    }

    private static GraphicsPath Rounded(Rectangle r, int radius)
    {
        int d = radius * 2;
        GraphicsPath path = new GraphicsPath();
        path.AddArc(r.X, r.Y, d, d, 180, 90);
        path.AddArc(r.Right - d, r.Y, d, d, 270, 90);
        path.AddArc(r.Right - d, r.Bottom - d, d, d, 0, 90);
        path.AddArc(r.X, r.Bottom - d, d, d, 90, 90);
        path.CloseFigure();
        return path;
    }

    protected override void OnPaint(PaintEventArgs e)
    {
        base.OnPaint(e);
        Graphics g = e.Graphics;
        g.SmoothingMode = SmoothingMode.AntiAlias;
        g.PixelOffsetMode = PixelOffsetMode.HighQuality;
        using (GraphicsPath path = Rounded(new Rectangle(0, 0, Width - 1, Height - 1), 28))
        {
            using (SolidBrush baseBrush = new SolidBrush(Mix(Color.White, _accentHex, 0.04)))
                g.FillPath(baseBrush, path);
            GraphicsState state = g.Save();
            g.SetClip(path, CombineMode.Intersect);
            double sec = Math.Max(0, (DateTime.UtcNow - _shownAt).TotalMilliseconds / 1000.0);
            double phase = (sec % 6.4) / 6.4;
            double opacity = KeyPos(phase, 0.55, 0.72, 0.8);
            if (DateTime.UtcNow < _typingUntil) opacity = Math.Min(1.0, opacity + 0.08);
            DrawBlob(g, KeyPos(phase, 84, 89, 84), KeyPos(phase, 52, 42, 56), 92, 70, _accentHex, 0.24 * opacity);
            DrawBlob(g, KeyPos(phase, 86, 84, 90), KeyPos(phase, 46, 62, 55), 95, 64, _accent2, 0.20 * opacity);
            DrawBlob(g, KeyPos(phase, 80, 90, 84), KeyPos(phase, 68, 36, 50), 82, 58, _accent3, 0.13 * opacity);
            g.Restore(state);
            using (Pen rim = new Pen(Mix(Color.White, _accentHex, 0.42), 1.2f))
                g.DrawPath(rim, path);
            DrawSendButton(g);
        }
    }

    private void DrawSendButton(Graphics g)
    {
        Rectangle circle = SendRect;
        if (_sendPressed) circle.Inflate(-1, -1);
        using (SolidBrush glow = new SolidBrush(Color.FromArgb(26, _accentInk)))
            g.FillEllipse(glow, new Rectangle(circle.X - 1, circle.Y + 3, circle.Width + 2, circle.Height + 2));
        Color fill = _sendHover ? Color.FromArgb(36, 39, 46) : _accentInk;
        if (_sendPressed) fill = Mix(fill, Color.Black, 0.12);
        using (SolidBrush brush = new SolidBrush(fill))
            g.FillEllipse(brush, circle);
        using (Pen sheen = new Pen(Color.FromArgb(32, 255, 255, 255), 1.2f))
            g.DrawEllipse(sheen, new RectangleF(circle.X + 1.2f, circle.Y + 1.2f, circle.Width - 2.4f, circle.Height - 2.4f));
        float cx = circle.X + circle.Width / 2f;
        float cy = circle.Y + circle.Height / 2f + 0.6f;
        using (Pen arrow = new Pen(Color.White, 2.6f))
        {
            arrow.StartCap = LineCap.Round;
            arrow.EndCap = LineCap.Round;
            arrow.LineJoin = LineJoin.Round;
            using (GraphicsPath tip = new GraphicsPath())
            {
                tip.StartFigure();
                tip.AddLine(cx - 6.2f, cy - 0.4f, cx, cy - 6.8f);
                tip.AddLine(cx, cy - 6.8f, cx + 6.2f, cy - 0.4f);
                tip.StartFigure();
                tip.AddLine(cx, cy - 6.8f, cx, cy + 8.0f);
                g.DrawPath(arrow, tip);
            }
        }
    }

    private void WireDrag(Control control)
    {
        control.MouseDown += AnyMouseDown;
        control.MouseMove += AnyMouseMove;
        control.MouseUp += AnyMouseUp;
    }

    private bool IsOverSend(Control sender, MouseEventArgs e)
    {
        return SendRect.Contains(PointToClient(sender.PointToScreen(e.Location)));
    }

    private void AnyMouseDown(object sender, MouseEventArgs e)
    {
        if (e.Button != MouseButtons.Left) return;
        Control control = (Control)sender;
        if (IsOverSend(control, e))
        {
            _sendPressed = true;
            _sendHover = true;
            Invalidate();
            return;
        }
        _pressActive = true;
        _dragging = false;
        _pressStarted = DateTime.UtcNow;
    }

    private void AnyMouseMove(object sender, MouseEventArgs e)
    {
        Control control = (Control)sender;
        bool over = IsOverSend(control, e);
        if (over != _sendHover)
        {
            _sendHover = over;
            Cursor = over ? Cursors.Hand : Cursors.Default;
            Invalidate();
        }
        if (!_pressActive || _sendPressed) return;
        if ((Control.MouseButtons & MouseButtons.Left) == 0) return;
        if (!_dragging && (DateTime.UtcNow - _pressStarted).TotalMilliseconds >= 260)
        {
            _dragging = true;
            _dragStartCursor = Cursor.Position;
            _dragStartWindow = Location;
            Capture = true;
            Cursor = Cursors.SizeAll;
        }
        if (_dragging)
        {
            Point now = Cursor.Position;
            Location = new Point(_dragStartWindow.X + now.X - _dragStartCursor.X, _dragStartWindow.Y + now.Y - _dragStartCursor.Y);
        }
    }

    private void AnyMouseUp(object sender, MouseEventArgs e)
    {
        Control control = (Control)sender;
        if (_sendPressed)
        {
            _sendPressed = false;
            _sendHover = IsOverSend(control, e);
            Cursor = _sendHover ? Cursors.Hand : Cursors.Default;
            Invalidate();
            if (_sendHover) Submit();
            return;
        }
        bool wasDragging = _dragging;
        _pressActive = false;
        _dragging = false;
        if (Capture) Capture = false;
        if (wasDragging) Cursor = Cursors.Default;
        if (!wasDragging) _box.Focus();
    }

    private void BeginFadeOut()
    {
        if (!Visible || _fadeTimer == null || _fadeTimer.Enabled) return;
        _fadeStart = DateTime.UtcNow;
        _fadeTimer.Start();
    }

    private static double KeyPos(double p, double a, double b, double c)
    {
        if (p < 0.35) return a + (b - a) * (p / 0.35);
        if (p < 0.65) return b + (c - b) * ((p - 0.35) / 0.30);
        return c + (a - c) * ((p - 0.65) / 0.35);
    }

    private static Color WithAlpha(Color c, double alpha)
    {
        int a = (int)Math.Round(Math.Max(0, Math.Min(1, alpha)) * 255.0);
        return Color.FromArgb(a, c.R, c.G, c.B);
    }

    private void DrawBlob(Graphics g, double px, double py, double rx, double ry, Color color, double alpha)
    {
        int cx = (int)Math.Round(Width * px / 100.0);
        int cy = (int)Math.Round(Height * py / 100.0);
        int w = (int)Math.Round(rx * 2);
        int h = (int)Math.Round(ry * 2);
        Rectangle area = new Rectangle(cx - w / 2, cy - h / 2, w, h);
        using (GraphicsPath blob = new GraphicsPath())
        {
            blob.AddEllipse(area);
            using (PathGradientBrush brush = new PathGradientBrush(blob))
            {
                brush.CenterPoint = new PointF(cx, cy);
                brush.CenterColor = WithAlpha(color, alpha);
                brush.SurroundColors = new Color[] { WithAlpha(color, 0) };
                g.FillPath(brush, blob);
            }
        }
    }

    protected override CreateParams CreateParams
    {
        get
        {
            CreateParams cp = base.CreateParams;
            cp.ClassStyle |= 0x20000;
            return cp;
        }
    }

    private static Color Mix(Color a, Color b, double t)
    {
        return Color.FromArgb(
            (int)Math.Round(a.R + (b.R - a.R) * t),
            (int)Math.Round(a.G + (b.G - a.G) * t),
            (int)Math.Round(a.B + (b.B - a.B) * t));
    }

    private static string FindColor(string json, string key)
    {
        int i = json.IndexOf("\"" + key + "\"");
        if (i < 0) return "";
        i = json.IndexOf('#', i);
        if (i < 0 || i + 7 > json.Length) return "";
        string hex = json.Substring(i, 7);
        for (int k = 1; k < hex.Length; k++) if (!Uri.IsHexDigit(hex[k])) return "";
        return hex;
    }

    private void LoadAccent()
    {
        try
        {
            if (File.Exists(_accentFile))
            {
                string json = File.ReadAllText(_accentFile, Encoding.UTF8);
                string hex = FindColor(json, "hex");
                string ink = FindColor(json, "ink");
                string a2 = FindColor(json, "aux1");
                string a3 = FindColor(json, "aux2");
                if (hex.Length > 0) _accentHex = ColorTranslator.FromHtml(hex);
                if (ink.Length > 0) _accentInk = ColorTranslator.FromHtml(ink);
                if (a2.Length > 0) _accent2 = ColorTranslator.FromHtml(a2);
                if (a3.Length > 0) _accent3 = ColorTranslator.FromHtml(a3);
            }
        }
        catch { }
        Color surface = Mix(Color.White, _accentHex, 0.04);
        BackColor = surface;
        _box.BackColor = surface;
        _placeholder.BackColor = surface;
        _hint.BackColor = surface;
        Invalidate();
    }

    private void InstallHook()
    {
        if (_hookId != IntPtr.Zero) return;
        _hookProc = HookCallback;
        _hookId = SetWindowsHookEx(13, _hookProc, GetModuleHandle(null), 0);
    }

    private bool ModsDown()
    {
        bool alt = (GetAsyncKeyState(0x12) & 0x8000) != 0;
        bool ctrl = (GetAsyncKeyState(0x11) & 0x8000) != 0;
        bool shift = (GetAsyncKeyState(0x10) & 0x8000) != 0;
        bool win = ((GetAsyncKeyState(0x5B) | GetAsyncKeyState(0x5C)) & 0x8000) != 0;
        return alt == ((_mods & 1) != 0) && ctrl == ((_mods & 2) != 0) && shift == ((_mods & 4) != 0) && win == ((_mods & 8) != 0);
    }

    private IntPtr HookCallback(int nCode, IntPtr wParam, IntPtr lParam)
    {
        if (nCode >= 0)
        {
            KBDLLHOOKSTRUCT info = (KBDLLHOOKSTRUCT)Marshal.PtrToStructure(lParam, typeof(KBDLLHOOKSTRUCT));
            int msg = wParam.ToInt32();
            if (info.vkCode == _vk && (msg == 0x0100 || msg == 0x0104) && ModsDown())
            {
                if (!_swallowUp)
                {
                    _swallowUp = true;
                    ShowQuick();
                }
                return (IntPtr)1;
            }
            if (_swallowUp && info.vkCode == _vk && (msg == 0x0101 || msg == 0x0105))
            {
                _swallowUp = false;
                return (IntPtr)1;
            }
        }
        return CallNextHookEx(_hookId, nCode, wParam, lParam);
    }

    private void BoxKeyDown(object sender, KeyEventArgs e)
    {
        if (e.KeyCode == Keys.Escape)
        {
            e.SuppressKeyPress = true;
            BeginFadeOut();
            return;
        }
        if (e.KeyCode == Keys.Enter && !e.Shift)
        {
            e.SuppressKeyPress = true;
            Submit();
        }
    }

    private static string EscapeJson(string text)
    {
        StringBuilder sb = new StringBuilder();
        foreach (char c in text)
        {
            if (c == '\\') sb.Append("\\\\");
            else if (c == '"') sb.Append("\\\"");
            else if (c == '\n') sb.Append("\\n");
            else if (c == '\r') sb.Append("\\r");
            else if (c == '\t') sb.Append("\\t");
            else if (c < ' ') { }
            else sb.Append(c);
        }
        return sb.ToString();
    }

    private void Submit()
    {
        string text = _box.Text.Trim();
        if (text.Length == 0) return;
        try
        {
            string id = DateTimeOffset.UtcNow.ToUnixTimeMilliseconds().ToString();
            string json = "{\"id\":\"" + id + "\",\"text\":\"" + EscapeJson(text) + "\"}";
            File.WriteAllText(_quickFile, json, new UTF8Encoding(false));
            _box.Text = "";
            BeginFadeOut();
        }
        catch { }
    }

    private void ShowQuick()
    {
        LoadAccent();
        _fadeTimer.Stop();
        Opacity = 1.0;
        Rectangle area = Screen.FromPoint(Cursor.Position).WorkingArea;
        int x = area.Left + (area.Width - Width) / 2;
        int y = area.Top + Math.Max(48, area.Height / 5);
        Location = new Point(x, y);
        _shownAt = DateTime.UtcNow;
        Show();
        ForceForeground();
        _box.Focus();
        _box.SelectAll();
        Timer reFocus = new Timer();
        reFocus.Interval = 180;
        reFocus.Tick += delegate {
            reFocus.Stop();
            reFocus.Dispose();
            if (Visible) { ForceForeground(); _box.Focus(); }
        };
        reFocus.Start();
    }

    private void ForceForeground()
    {
        IntPtr foreground = GetForegroundWindow();
        uint pid;
        uint foregroundThread = GetWindowThreadProcessId(foreground, out pid);
        uint currentThread = GetCurrentThreadId();
        bool attached = foregroundThread != 0 && foregroundThread != currentThread && AttachThreadInput(currentThread, foregroundThread, true);
        ShowWindow(Handle, 5);
        BringWindowToTop(Handle);
        SetForegroundWindow(Handle);
        SetFocus(Handle);
        if (attached) AttachThreadInput(currentThread, foregroundThread, false);
    }

    protected override void WndProc(ref Message m)
    {
        if (m.Msg == 0x0312 && m.WParam.ToInt32() == HotkeyId)
        {
            ShowQuick();
            return;
        }
        base.WndProc(ref m);
    }

    protected override void OnDeactivate(EventArgs e)
    {
        base.OnDeactivate(e);
        if ((DateTime.UtcNow - _shownAt).TotalMilliseconds < 1100) return;
        BeginFadeOut();
    }

    protected override void OnVisibleChanged(EventArgs e)
    {
        base.OnVisibleChanged(e);
        if (_animTimer == null || _fadeTimer == null) return;
        if (Visible) _animTimer.Start(); else { _animTimer.Stop(); _fadeTimer.Stop(); Opacity = 1.0; }
    }

    protected override void OnFormClosing(FormClosingEventArgs e)
    {
        if (e.CloseReason == CloseReason.UserClosing)
        {
            e.Cancel = true;
            Hide();
            return;
        }
        UnregisterHotKey(Handle, HotkeyId);
        if (_hookId != IntPtr.Zero)
        {
            UnhookWindowsHookEx(_hookId);
            _hookId = IntPtr.Zero;
        }
        base.OnFormClosing(e);
    }

    public static void Start(uint mods, uint vk, string quickFile)
    {
        Application.EnableVisualStyles();
        Application.SetCompatibleTextRenderingDefault(false);
        DshQuickForm form = new DshQuickForm(mods, vk, quickFile);
        IntPtr handle = form.Handle;
        Application.Run();
    }
}
'@

Add-Type -TypeDefinition $code -ReferencedAssemblies System.Windows.Forms,System.Drawing
if ([string]::IsNullOrWhiteSpace($QuickFile)) { $QuickFile = Join-Path $PSScriptRoot 'quick.message.json' }
[DshQuickForm]::Start([uint32]$Mods, [uint32]$Vk, $QuickFile)
