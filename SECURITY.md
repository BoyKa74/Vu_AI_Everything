# Security Policy

## Supported versions

AI Everything is a static catalog deployed from `main`. Only the latest `main` is supported.

## Reporting a vulnerability

Please **do not open a public issue** for a security vulnerability.

Use GitHub's private vulnerability reporting:

1. Open the **Security** tab of this repository.
2. Choose **Report a vulnerability**.
3. Include a description, impact, affected URL/file/commit, reproduction steps and any suggested fix.

We will acknowledge the report as soon as possible and coordinate disclosure.

## Scope

In scope:

- XSS or HTML injection through catalog data or rendering.
- Malicious resource URLs or injected content.
- Leaked secrets, credentials or tokens in the repository or GitHub Actions.
- Supply-chain or workflow issues.
- Privacy or tracking issues introduced by the catalog.

Out of scope: vulnerabilities in third-party resources linked from the catalog. Report those to the upstream project instead.

## Safe harbor

We will not pursue legal action for good-faith research that follows this policy and does not access private data, degrade the site or attack third parties.

## No bug bounty

This is a volunteer, static catalog; no monetary bounty is offered.

---

## Báo cáo lỗ hổng (Tiếng Việt)

Vui lòng **không mở issue công khai** cho lỗ hổng bảo mật. Vào tab **Security** của repository, chọn **Report a vulnerability** và gửi mô tả, mức ảnh hưởng, URL/file/commit liên quan, các bước tái hiện và đề xuất sửa (nếu có).

Lỗ hổng nằm trong các dự án third-party được catalog liên kết không thuộc phạm vi này; hãy báo cho dự án gốc. Đây là dự án tình nguyện, không có bug bounty.
