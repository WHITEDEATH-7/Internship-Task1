# 💻 Professional Developer Portfolio — AWS Cloud Deployment

[![AWS S3](https://img.shields.io/badge/AWS-S3-FF9900?style=for-the-badge&logo=amazons3&logoColor=white)](https://aws.amazon.com/)
[![AWS CloudFront](https://img.shields.io/badge/AWS-CloudFront-232F3E?style=for-the-badge&logo=amazonwebservices&logoColor=white)](https://aws.amazon.com/cloudfront/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![License: MIT](https://img.shields.io/badge/License-MIT-green.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)

A production-ready, high-performance, and fully responsive static portfolio website. This project showcases frontend craftsmanship (semantic HTML5, modern CSS Grid/Variables, vanilla ES6+ JavaScript) combined with cloud engineering best practices on Amazon Web Services (AWS) using S3, CloudFront, and secure Origin Access Control (OAC).

🚀 **Live Deployment URL:** [https://d3isxu9aye0vve.cloudfront.net/](https://d3isxu9aye0vve.cloudfront.net/)

---

## 📋 Table of Contents

- [Project Overview](#-project-overview)
- [Architecture & Design](#-architecture--design)
- [Features](#-features)
- [Tech Stack](#-tech-stack)
- [Folder Structure](#-folder-structure)
- [AWS Deployment Guide](#-aws-deployment-guide)
- [AWS CLI Commands Reference](#-aws-cli-commands-reference)
- [Screenshots & Visuals](#-screenshots--visuals)
- [Screen Recording & Demo](#-screen-recording--demo)
- [Local Installation](#-local-installation)
- [Future Enhancements](#-future-enhancements)
- [Author Profile](#-author-profile)
- [License](#-license)

---

## 🔍 Project Overview

This repository represents an internship milestone demonstrating the implementation of a modern, fast, and accessible portfolio, coupled with secure cloud hosting. 

### Why Amazon S3?
- **Serverless Hosting:** S3 eliminates the need to manage web servers, reducing administrative overhead.
- **Cost Efficiency:** Extremely low pricing model based purely on storage and access.
- **Durability & High Availability:** Built on AWS's globally redundant infrastructure.

### Why Amazon CloudFront?
- **Global CDN:** Caches content at edge locations worldwide to minimize latency.
- **HTTPS Enforcement:** Secures transport layer traffic globally with SSL/TLS encryption.
- **Origin Shield & OAC:** Secures the origin bucket by preventing direct public access and forcing all entry through CloudFront.

---

## 🏗️ Architecture & Design

Below is the conceptual architecture of the deployment model:

```mermaid
sequenceDiagram
    autonumber
    actor User as Web Client (Browser)
    participant CF as Amazon CloudFront (CDN)
    participant S3 as Amazon S3 (Private Bucket)
    
    User->>CF: Request Website (via HTTPS)
    Note over CF: Check Cache at Edge Location
    alt Cache Hit
        CF-->>User: Return Cached Assets (Fastest)
    else Cache Miss
        CF->>S3: Authenticated Request (OAC SigV4)
        S3-->>CF: Return index.html / CSS / JS
        Note over CF: Cache Assets Globally
        CF-->>User: Serve Decoded Web Content
    end
```

### Architectural Flow Description
1. The **User** requests the site securely over HTTPS via the CloudFront URL.
2. **CloudFront** intercepts the request at the nearest Edge Location. If cached, it returns the content instantly.
3. If not cached (cache miss), CloudFront uses **Origin Access Control (OAC)** to sign the request and fetch files from the private S3 bucket.
4. **S3** receives the request, verifies the Bucket Policy allowing access only to the CloudFront OAC, and returns the assets.

---

## 🌟 Features

- **Modern Responsive Design:** Adapts fluidly across Desktop, Tablet, and Mobile views.
- **Premium CSS Aesthetics:** Custom glassmorphism overlays, curated dark mode palettes, and smooth transition properties.
- **Performance Optimizations:** Minimal dependency weight, preloaded web typography, and clean JavaScript modules.
- **Accessibility (a11y) Focused:** Uses standard semantic HTML5 elements, explicit `aria-label` tags, screen reader skip-links, and respects `prefers-reduced-motion` media queries.
- **SEO Ready:** Open Graph protocol metadata, Twitter Card bindings, canonical link headers, and structured keyword optimization.

---

## 🛠️ Tech Stack

- **Frontend Core:** HTML5, CSS3 (Vanilla design variables, Flexbox, Grid), JavaScript (ES6+ DOM manipulation).
- **AWS Infrastructure:** S3 (Simple Storage Service), CloudFront (Content Delivery Network), IAM (Identity & Access Management).
- **Tooling:** Git, GitHub, AWS CLI.

---

## 📂 Folder Structure

```
portfolio/
├── .git/
├── assets/
│   └── images/
│       └── a6bc376eef6e375ad79854d1b1fb624d.png
├── demo/
│   └── deployment-demo.mp4
├── screenshots/
│   ├── cloudfront-distributions.png
│   ├── cloudfront-oac-config.png
│   ├── deployed-website-about.png
│   ├── deployed-website-contact.png
│   ├── deployed-website-hero.png
│   ├── deployed-website-projects.png
│   ├── deployed-website-skills.png
│   ├── s3-bucket-list.png
│   └── s3-bucket-policy.png
├── index.html
├── main.js
├── styles.css
└── README.md
```

---

## ☁️ AWS Deployment Guide

### Step 1: IAM Configuration
1. Create a dedicated IAM deployment user with programmatic access instead of using root accounts.
2. Assign narrow policies allowing S3 sync operations and CloudFront cache invalidation.

### Step 2: S3 Bucket Setup
1. Create a new S3 bucket (e.g., `tushar-portfolio`). Disable "Block all public access" as we keep the bucket fully private and access it only via CloudFront.
2. Enable **Static Website Hosting** in the S3 properties tab, setting `index.html` as the index and error document.

### Step 3: CloudFront & OAC Integration
1. Create a new CloudFront distribution.
2. Select the S3 bucket's regional domain as the Origin.
3. Enable **Origin Access Control (OAC)** and create a new control configuration.
4. Set **Viewer Protocol Policy** to `Redirect HTTP to HTTPS`.
5. Specify `index.html` as the **Default Root Object**.

### Step 4: S3 Bucket Policy
1. Apply the policy generated by CloudFront to the S3 bucket permissions page to restrict access solely to CloudFront:
```json
{
    "Version": "2008-10-17",
    "Id": "PolicyForCloudFrontPrivateContent",
    "Statement": [
        {
            "Sid": "AllowCloudFrontServicePrincipal",
            "Effect": "Allow",
            "Principal": {
                "Service": "cloudfront.amazonaws.com"
            },
            "Action": "s3:GetObject",
            "Resource": "arn:aws:s3:::your-bucket-name/*",
            "Condition": {
                "StringEquals": {
                    "AWS:SourceArn": "arn:aws:cloudfront::YOUR_ACCOUNT_ID:distribution/YOUR_DISTRIBUTION_ID"
                }
            }
        }
    ]
}
```

---

## 💻 AWS CLI Commands Reference

Use these essential commands to manage and deploy updates straight from your terminal:

### 1. Configure the AWS CLI Profile
```bash
aws configure
```
*Prompts for your `Access Key ID`, `Secret Access Key`, `Default region` (e.g. `us-east-1`), and `Output format` (`json`).*

### 2. Synchronize Code to S3 Origin
```bash
aws s3 sync . s3://your-bucket-name --exclude ".git/*" --exclude "README.md" --exclude "screenshots/*" --exclude "demo/*" --cache-control "max-age=86400"
```
*Uploads local directory contents to the S3 bucket, excluding repository configurations and heavy media assets, while setting cache control.*

### 3. Invalidate CDN Cache
```bash
aws cloudfront create-invalidation --distribution-id YOUR_DISTRIBUTION_ID --paths "/*"
```
*Purges cached copies from edge locations globally to force the immediate distribution of your latest commits.*

---

## 🖼️ Screenshots & Visuals

Here are the step-by-step console verifications from the AWS Deployment process:

### AWS Console & S3 Setup
| ![S3 Buckets List](screenshots/s3-bucket-list.png) |
|:--:|
| *Figure 1: S3 Buckets console panel containing active deployment configurations.* |

| ![S3 Bucket Policy](screenshots/s3-bucket-policy.png) |
|:--:|
| *Figure 2: Custom IAM Policy applied to S3 restrict access solely to the CloudFront OAC principal.* |

### CloudFront Configuration
| ![CloudFront Distribution Setup](screenshots/cloudfront-distributions.png) |
|:--:|
| *Figure 3: Global CloudFront Distribution panel serving HTTP/2/3 edge caching.* |

| ![CloudFront Origin Access Control](screenshots/cloudfront-oac-config.png) |
|:--:|
| *Figure 4: Explicit Origin Access Control configuration locking down S3 bucket access.* |

### Deployed Site Preview
| ![Deployed Website Hero](screenshots/deployed-website-hero.png) |
|:--:|
| *Figure 5: Deployed portfolio hero canvas highlighting responsive glassmorphic interfaces.* |

| ![Deployed Website About](screenshots/deployed-website-about.png) |
|:--:|
| *Figure 6: Professional background card and narrative layout.* |

| ![Deployed Website Skills](screenshots/deployed-website-skills.png) |
|:--:|
| *Figure 7: Skills and tech competencies segment.* |

| ![Deployed Website Projects](screenshots/deployed-website-projects.png) |
|:--:|
| *Figure 8: Projects Grid container containing deep links and tags.* |

| ![Deployed Website Contact](screenshots/deployed-website-contact.png) |
|:--:|
| *Figure 9: Fully functional contact form and social link anchors.* |

---

## 📹 Screen Recording & Demo

To view a high-resolution, interactive walk-through demonstrating local code editing, terminal-based AWS CLI sync, CloudFront invalidation, and final deployment verifications:

1. Locate the video file directly in the repository at [demo/deployment-demo.mp4](demo/deployment-demo.mp4).
2. Or open the file in your preferred media player.

---

## 🚀 Local Installation

Get this project running locally on your workstation in under 2 minutes:

```bash
# 1. Clone the repository
git clone https://github.com/WHITEDEATH-7/Internship-Task1.git

# 2. Enter the project directory
cd Internship-Task1

# 3. Launch with Live Server (VS Code Extension) or simply open index.html
start index.html
```

---

## 🔮 Future Enhancements

- **Domain Names & Route 53:** Hook up custom DNS routing policies (e.g., `tusharjadav.dev`) with Route 53.
- **CI/CD Automation:** Configure GitHub Actions pipelines to auto-deploy changes to S3 and auto-invalidate CloudFront distribution caches on every main branch commit.
- **Infrastructure as Code (IaC):** Refactor the setup into declarative configuration templates using Terraform or AWS CloudFormation.
- **Monitoring & Security:** Set up CloudWatch alarms for tracking HTTP errors and AWS WAF (Web Application Firewall) policies to shield against web attacks.

---

## 👨‍💻 Author Profile

**Jadav Tushar**
- **Email:** [tushar.jadav575@gmail.com](mailto:tushar.jadav575@gmail.com)
- **LinkedIn:** [linkedin.com/in/tusharjadav](https://linkedin.com/in/tusharjadav)
- **GitHub:** [github.com/WHITEDEATH-7](https://github.com/WHITEDEATH-7)

---

## 📄 License

This repository is distributed under the [MIT License](https://opensource.org/licenses/MIT). Feel free to customize and use it for your own portfolios!
