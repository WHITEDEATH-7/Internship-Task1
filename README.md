# Static Portfolio — AWS S3 + CloudFront

A production-ready static portfolio hosted on Amazon S3 and served globally through CloudFront over HTTPS.

---

## Architecture

```
Browser
  │
  ▼
CloudFront (CDN — Edge Location nearest to user)
  │  HTTPS, caching, compression
  ▼
S3 Bucket (Origin — static files)
  │  index.html, styles.css, main.js, assets/
  ▼
Response served
```

---

## AWS Services Used

| Service | Purpose |
|---|---|
| **Amazon S3** | Stores and serves static files (HTML, CSS, JS, assets) |
| **CloudFront** | CDN — delivers files from edge locations, enforces HTTPS |
| **IAM** | Secure access control — no root user for deployments |
| **ACM** *(optional)* | SSL/TLS certificate for custom domain |
| **Route 53** *(optional)* | Custom domain DNS management |

---

## Project Structure

```
portfolio/
├── index.html       # Single-page portfolio
├── styles.css       # All styles (design tokens, responsive layout)
├── main.js          # Nav toggle, scroll observer
├── assets/
│   └── images/      # Optimized images (WebP preferred)
└── README.md
```

---

## Local Development

No build step required — plain HTML/CSS/JS.

```bash
# Clone the repo
git clone https://github.com/yourusername/portfolio.git
cd portfolio

# Open in browser (or use Live Server in VS Code)
open index.html
```

---

## Deployment to AWS

### 1 — Configure AWS CLI

```bash
aws configure
# Enter: Access Key, Secret Key, Region (e.g. us-east-1), Output (json)
```

### 2 — Create S3 bucket

```bash
aws s3 mb s3://your-portfolio-bucket-name --region us-east-1
```

### 3 — Enable static website hosting

```bash
aws s3 website s3://your-bucket-name \
  --index-document index.html \
  --error-document index.html
```

### 4 — Upload files

```bash
aws s3 sync . s3://your-bucket-name \
  --exclude ".git/*" \
  --exclude "README.md" \
  --cache-control "max-age=86400"
```

### 5 — Create CloudFront distribution

Configure via AWS Console or CLI:
- Origin: S3 bucket (use OAC — Origin Access Control)
- Viewer Protocol Policy: Redirect HTTP → HTTPS
- Default root object: `index.html`
- Price class: Use Only North America and Europe *(or All)*

### 6 — Invalidate cache after updates

```bash
aws cloudfront create-invalidation \
  --distribution-id YOUR_DIST_ID \
  --paths "/*"
```

---

## Screenshots

| | |
|---|---|
| S3 Bucket | *(add screenshot)* |
| S3 Website Hosting | *(add screenshot)* |
| CloudFront Distribution | *(add screenshot)* |
| Live Site | *(add screenshot)* |

---

## Live URL

- CloudFront: `https://xxxxxxxxxxxx.cloudfront.net`
- Custom Domain *(optional)*: `https://yourname.dev`

---

## GitHub

`https://github.com/yourusername/portfolio`

---

## Why this stack?

| Decision | Why |
|---|---|
| **S3 for hosting** | Zero-server, near-zero cost, built-in redundancy |
| **CloudFront** | Global edge delivery, HTTPS enforced, caching |
| **OAC over public bucket** | Bucket stays private; CloudFront is the only entry point |
| **Static HTML/CSS/JS** | No framework = fastest possible load, no build pipeline |
| **Space Grotesk + JetBrains Mono** | Sharp, developer-appropriate type pairing |
