param(
    [int]$Port = 3000,
    [string]$RootDir = "",
    [string]$OpenPath = "resume/"
)

$ErrorActionPreference = "Continue"

if (-not [string]::IsNullOrWhiteSpace($RootDir)) {
    $RootDir = $RootDir.Trim().Trim('"', "'").TrimEnd('\', '/')
}

if ([string]::IsNullOrWhiteSpace($RootDir)) {
    if (Test-Path -LiteralPath (Join-Path $PSScriptRoot "portfolio_build")) {
        $RootDir = Join-Path $PSScriptRoot "portfolio_build"
    } elseif (Test-Path -LiteralPath (Join-Path $PSScriptRoot "out")) {
        $RootDir = Join-Path $PSScriptRoot "out"
    } else {
        $RootDir = $PSScriptRoot
    }
}

if (-not (Test-Path -LiteralPath $RootDir)) {
    Write-Host "[ERROR] Target directory not found: $RootDir" -ForegroundColor Red
    exit 1
}

$RootDir = (Resolve-Path -LiteralPath $RootDir).Path

# Bind port with a fresh listener per port
$listener = $null
$bound = $false

for ($p = $Port; $p -le ($Port + 30); $p++) {
    $l = New-Object System.Net.HttpListener
    try {
        $prefix = "http://127.0.0.1:$p/"
        $l.Prefixes.Add($prefix)
        $l.Start()
        $listener = $l
        $Port = $p
        $bound = $true
        break
    } catch {
        try { $l.Close() } catch {}
    }
}

if (-not $bound) {
    Write-Host "[ERROR] Could not bind any port from $Port to $($Port + 30)." -ForegroundColor Red
    exit 1
}

$targetSub = if ([string]::IsNullOrWhiteSpace($OpenPath) -or $OpenPath -eq "none") { "" } else { $OpenPath.TrimStart('/') }
$url = "http://127.0.0.1:$Port/$targetSub"
Write-Host "==========================================================" -ForegroundColor Cyan
Write-Host "  CF - AETHER Interactive Portfolio & Resume (Offline)" -ForegroundColor Green
Write-Host "  Local Server URL: http://127.0.0.1:$Port/" -ForegroundColor Yellow
Write-Host "  [Note] Keep this console window open during presentation." -ForegroundColor Gray
Write-Host "==========================================================" -ForegroundColor Cyan

if (-not [string]::IsNullOrWhiteSpace($OpenPath) -and $OpenPath -ne "none") {
    Write-Host "  Launching browser: $url" -ForegroundColor Cyan
    Start-Process $url
}

$mimeTypes = @{
    ".html" = "text/html; charset=utf-8"
    ".htm"  = "text/html; charset=utf-8"
    ".css"  = "text/css; charset=utf-8"
    ".js"   = "application/javascript; charset=utf-8"
    ".mjs"  = "application/javascript; charset=utf-8"
    ".json" = "application/json; charset=utf-8"
    ".png"  = "image/png"
    ".jpg"  = "image/jpeg"
    ".jpeg" = "image/jpeg"
    ".gif"  = "image/gif"
    ".svg"  = "image/svg+xml"
    ".ico"  = "image/x-icon"
    ".woff" = "font/woff"
    ".woff2"= "font/woff2"
    ".ttf"  = "font/ttf"
    ".otf"  = "font/otf"
    ".hdr"  = "application/octet-stream"
    ".txt"  = "text/plain; charset=utf-8"
}

try {
    while ($listener.IsListening) {
        try {
            $context = $listener.GetContext()
            $request = $context.Request
            $response = $context.Response

            $rawUrl = $request.RawUrl.Split('?')[0]
            $decodedUrl = [System.Uri]::UnescapeDataString($rawUrl)
            if ([string]::IsNullOrWhiteSpace($decodedUrl) -or $decodedUrl -eq "/") {
                $relPath = "index.html"
            } else {
                $relPath = $decodedUrl.TrimStart('/')
            }

            $filePath = [System.IO.Path]::Combine($RootDir, $relPath.Replace('/', [System.IO.Path]::DirectorySeparatorChar))

            if (Test-Path -LiteralPath $filePath -PathType Container) {
                $filePath = [System.IO.Path]::Combine($filePath, "index.html")
            } elseif (-not (Test-Path -LiteralPath $filePath -PathType Leaf)) {
                if (Test-Path -LiteralPath ($filePath + ".html") -PathType Leaf) {
                    $filePath = $filePath + ".html"
                } elseif (Test-Path -LiteralPath ([System.IO.Path]::Combine($filePath, "index.html")) -PathType Leaf) {
                    $filePath = [System.IO.Path]::Combine($filePath, "index.html")
                }
            }

            if (Test-Path -LiteralPath $filePath -PathType Leaf) {
                $ext = [System.IO.Path]::GetExtension($filePath).ToLower()
                $contentType = if ($mimeTypes.ContainsKey($ext)) { $mimeTypes[$ext] } else { "application/octet-stream" }
                $response.ContentType = $contentType
                $response.StatusCode = 200
                $response.AddHeader("Access-Control-Allow-Origin", "*")
                $response.AddHeader("Cache-Control", "no-cache")

                if ($request.HttpMethod -ne "HEAD") {
                    [byte[]]$bytes = [System.IO.File]::ReadAllBytes($filePath)
                    $response.ContentLength64 = $bytes.LongLength
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                }
            } else {
                $response.StatusCode = 404
                $notFoundPath = [System.IO.Path]::Combine($RootDir, "404.html")
                if (Test-Path -LiteralPath $notFoundPath) {
                    [byte[]]$bytes = [System.IO.File]::ReadAllBytes($notFoundPath)
                    $response.ContentType = "text/html; charset=utf-8"
                    $response.ContentLength64 = $bytes.LongLength
                    $response.OutputStream.Write($bytes, 0, $bytes.Length)
                } else {
                    [byte[]]$err = [System.Text.Encoding]::UTF8.GetBytes("404 Not Found")
                    $response.ContentLength64 = $err.LongLength
                    $response.OutputStream.Write($err, 0, $err.Length)
                }
            }

            $response.Close()
        } catch {
            # Ignore client aborts during rapid asset loading
        }
    }
} finally {
    if ($listener) {
        try { $listener.Stop() } catch {}
        try { $listener.Close() } catch {}
    }
}
