param(
  [string]$MediaPath = (Join-Path $PSScriptRoot '..\public\materials\agentic-ai-design-patterns\media'),
  [string]$OutputPath = (Join-Path $PSScriptRoot '..\public\materials\agentic-ai-design-patterns\media-themed')
)

$ErrorActionPreference = 'Stop'

Add-Type -AssemblyName System.Drawing

if (-not ('GuideMediaTheme' -as [type])) {
  $drawingAssembly = [System.Drawing.Bitmap].Assembly.Location
  $drawingPrimitivesAssembly = [System.Drawing.Color].Assembly.Location
  $gdiAssembly = Join-Path (Split-Path $drawingAssembly) 'System.Private.Windows.GdiPlus.dll'
  $windowsCoreAssembly = Join-Path (Split-Path $drawingAssembly) 'System.Private.Windows.Core.dll'
  Add-Type -ReferencedAssemblies @($drawingAssembly, $drawingPrimitivesAssembly, $gdiAssembly, $windowsCoreAssembly) -TypeDefinition @'
using System;
using System.Drawing;
using System.Drawing.Imaging;
using System.Runtime.InteropServices;

public static class GuideMediaTheme
{
    public static void Recolor(string input, string output)
    {
        using (var source = new Bitmap(input))
        using (var bitmap = new Bitmap(source.Width, source.Height, PixelFormat.Format32bppArgb))
        {
            using (var graphics = Graphics.FromImage(bitmap))
            {
                graphics.PageUnit = GraphicsUnit.Pixel;
                graphics.Clear(Color.White);
                graphics.DrawImage(source, new Rectangle(0, 0, bitmap.Width, bitmap.Height), 0, 0, source.Width, source.Height, GraphicsUnit.Pixel);
            }

            var rectangle = new Rectangle(0, 0, bitmap.Width, bitmap.Height);
            var data = bitmap.LockBits(rectangle, ImageLockMode.ReadWrite, PixelFormat.Format32bppArgb);
            try
            {
                var length = Math.Abs(data.Stride) * bitmap.Height;
                var pixels = new byte[length];
                Marshal.Copy(data.Scan0, pixels, 0, length);

                for (var y = 0; y < bitmap.Height; y++)
                {
                    var row = y * data.Stride;
                    for (var x = 0; x < bitmap.Width; x++)
                    {
                        var index = row + x * 4;
                        var blue = pixels[index];
                        var green = pixels[index + 1];
                        var red = pixels[index + 2];
                        var alpha = pixels[index + 3];

                        if (alpha > 0)
                        {
                            RecolorPixel(ref red, ref green, ref blue);
                            pixels[index] = blue;
                            pixels[index + 1] = green;
                            pixels[index + 2] = red;
                        }
                    }
                }

                Marshal.Copy(pixels, 0, data.Scan0, length);
            }
            finally
            {
                bitmap.UnlockBits(data);
            }

            bitmap.Save(output, ImageFormat.Png);
        }
    }

    private static void RecolorPixel(ref byte red, ref byte green, ref byte blue)
    {
        var r = red / 255.0;
        var g = green / 255.0;
        var b = blue / 255.0;
        var max = Math.Max(r, Math.Max(g, b));
        var min = Math.Min(r, Math.Min(g, b));
        var range = max - min;

        if (max > 0.965 && range < 0.045)
        {
            SetRgb(ref red, ref green, ref blue, 246, 250, 252);
            return;
        }

        if (range < 0.045)
        {
            if (max < 0.30)
            {
                SetRgb(ref red, ref green, ref blue, 16, 47, 70);
            }
            else if (max < 0.72)
            {
                SetRgb(ref red, ref green, ref blue, 66, 94, 115);
            }
            else
            {
                SetRgb(ref red, ref green, ref blue, 224, 239, 242);
            }
            return;
        }

        double hue;
        if (max == r)
            hue = 60 * ((g - b) / range % 6);
        else if (max == g)
            hue = 60 * ((b - r) / range + 2);
        else
            hue = 60 * ((r - g) / range + 4);

        if (hue < 0) hue += 360;
        var lightness = (max + min) / 2;
        var saturation = range / (1 - Math.Abs(2 * lightness - 1));

        if (hue >= 185 && hue <= 245)
        {
            if (lightness > 0.74)
                HslToRgb(171, 0.23, 0.93, ref red, ref green, ref blue);
            else
                HslToRgb(171, 0.78, 0.22 + Math.Min(0.12, lightness * 0.16), ref red, ref green, ref blue);
        }
        else if (hue >= 90 && hue <= 175)
        {
            if (lightness > 0.72)
                HslToRgb(165, 0.22, 0.92, ref red, ref green, ref blue);
            else
                HslToRgb(165, 0.72, 0.34, ref red, ref green, ref blue);
        }
    }

    private static void HslToRgb(double hue, double saturation, double lightness, ref byte red, ref byte green, ref byte blue)
    {
        var h = hue / 360.0;
        var q = lightness < 0.5 ? lightness * (1 + saturation) : lightness + saturation - lightness * saturation;
        var p = 2 * lightness - q;
        red = ToByte(HueToRgb(p, q, h + 1.0 / 3));
        green = ToByte(HueToRgb(p, q, h));
        blue = ToByte(HueToRgb(p, q, h - 1.0 / 3));
    }

    private static double HueToRgb(double p, double q, double t)
    {
        if (t < 0) t += 1;
        if (t > 1) t -= 1;
        if (t < 1.0 / 6) return p + (q - p) * 6 * t;
        if (t < 1.0 / 2) return q;
        if (t < 2.0 / 3) return p + (q - p) * (2.0 / 3 - t) * 6;
        return p;
    }

    private static byte ToByte(double value) => (byte)Math.Max(0, Math.Min(255, Math.Round(value * 255)));

    private static void SetRgb(ref byte red, ref byte green, ref byte blue, byte r, byte g, byte b)
    {
        red = r;
        green = g;
        blue = b;
    }
}
'@
}

New-Item -ItemType Directory -Path $OutputPath -Force | Out-Null
Get-ChildItem -LiteralPath $MediaPath -Filter 'image*.png' -File | Sort-Object Name | ForEach-Object {
  $target = Join-Path $OutputPath $_.Name
  [GuideMediaTheme]::Recolor($_.FullName, $target)
  Write-Output ("{0} -> {1}" -f $_.Name, $target)
}
