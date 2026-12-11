<div align="center">

# Khoi Git

Git GUI kiểu GitKraken cho Mac, Windows và Linux.
Xem graph nhánh, stage từng dòng, review và merge Pull Request trong app.

[![Bản mới nhất](https://img.shields.io/github/v/release/DinhVietKhoi/khoi-git-releases?label=version&color=555)](https://github.com/DinhVietKhoi/khoi-git-releases/releases/latest)
[![Lượt tải](https://img.shields.io/github/downloads/DinhVietKhoi/khoi-git-releases/total?label=downloads&color=555)](https://github.com/DinhVietKhoi/khoi-git-releases/releases)

**[Tải bản mới nhất →](https://github.com/DinhVietKhoi/khoi-git-releases/releases/latest)**

<br>

<img src="docs/graph.png" alt="Graph nhánh và commit" width="92%">

</div>

---

## Tính năng

- **Graph nhánh:** nhánh, tag, merge, stash và worktree trên cùng một màn. Chọn nhiều commit để xem diff gộp.
- **Stage từng dòng:** stage hoặc discard theo đoạn hoặc theo dòng, ngay trong khung diff.
- **Diff:** inline hoặc split, xem cả file. Thanh đánh dấu bên mép chỉ vị trí thay đổi trong file dài.
- **Tìm trong file:** `Cmd+F` ngay trong khung diff, `Enter` để nhảy kết quả.
- **Pull Request:** danh sách PR, lọc theo người, xem file, review, approve và merge không cần mở GitHub.
- **Thông báo:** CI pass/fail, review và comment mới trên PR của bạn.
- **Khác:** blame, lịch sử file, terminal. Giao diện tiếng Việt và tiếng Anh.
- **Cập nhật:** có bản mới app báo ngay, bấm một nút để cài.

<br>

<p align="center">
  <img src="docs/diff.png" alt="Diff split với thanh đánh dấu thay đổi" width="49%">
  <img src="docs/find.png" alt="Tìm trong file" width="49%">
</p>

---

## Tải về

Vào [bản mới nhất](https://github.com/DinhVietKhoi/khoi-git-releases/releases/latest) và chọn đúng file:

| Máy | File |
|---|---|
| Mac chip Apple (M1 trở lên) | `Khoi-Git-x.y.z-mac-arm64.dmg` |
| Mac Intel | `Khoi-Git-x.y.z-mac-x64.dmg` |
| Windows 64-bit | `Khoi-Git-x.y.z-win-x64.exe` |
| Linux (mọi bản) | `Khoi-Git-x.y.z-linux-x86_64.AppImage` |
| Ubuntu, Debian | `Khoi-Git-x.y.z-linux-amd64.deb` |

> Không chắc Mac của mình chip gì: bấm biểu tượng Apple → **About This Mac**. Dòng *Chip* ghi "Apple M…" thì chọn arm64, ghi "Intel" thì chọn x64.

## Cài đặt

<details>
<summary><b>Mac</b></summary>

1. Mở file `.dmg`.
2. Kéo **Khoi Git** vào **Applications**.
3. Eject ổ đĩa Khoi Git trong Finder.
4. Làm theo mục [Lần đầu mở trên Mac](#lần-đầu-mở-trên-mac) bên dưới.

</details>

<details>
<summary><b>Windows</b></summary>

Chạy file `.exe`. Nếu SmartScreen chặn, bấm **More info → Run anyway**.

</details>

<details>
<summary><b>Linux</b></summary>

**AppImage:** cấp quyền chạy rồi mở:

```bash
chmod +x Khoi-Git-*.AppImage
./Khoi-Git-*.AppImage
```

Nếu báo thiếu FUSE, cài `libfuse2` (Ubuntu 22.04 trở lên: `sudo apt install libfuse2t64` hoặc `libfuse2`).

**.deb:**

```bash
sudo apt install ./Khoi-Git-*.deb
```

Sau đó mở Khoi Git từ menu ứng dụng.

Đăng nhập GitHub trên Linux cần kho mật khẩu của máy (GNOME Keyring hoặc KWallet). Không có thì dùng tài khoản `gh`.

</details>

## Lần đầu mở trên Mac

App chưa được ký với Apple nên lần đầu macOS sẽ chặn. Chỉ phải làm một lần.

> **"Khoi Git is damaged… Move to Trash"**: bấm **Cancel**, không bấm Move to Trash. Mở Terminal và chạy:
>
> ```bash
> xattr -dr com.apple.quarantine "/Applications/Khoi Git.app"
> ```
>
> Sau đó mở lại app. App không hỏng, lệnh này chỉ gỡ cờ "tải từ internet" của macOS.

> **"Apple could not verify…"**: vào **System Settings → Privacy & Security**, kéo xuống mục Security, bấm **Open Anyway**.

## Đăng nhập GitHub

Màn đầu tiên cho chọn một trong ba cách:

- **Sign in with GitHub** (nên dùng): app hiện mã ngắn và link `github.com/login/device`. Mở link, dán mã, bấm **Authorize**. Không cần cài thêm gì.
- **Use the gh account on this machine**: dùng tài khoản của [GitHub CLI](https://cli.github.com) nếu máy đã đăng nhập `gh`.
- **Continue without signing in**: vẫn dùng git bình thường, nhưng thiếu Pull Request, avatar và clone/push repo private qua HTTPS.

Token nằm trong Keychain trên Mac, và trên Windows được mã hoá bằng kho bảo mật của hệ điều hành. Muốn thu hồi: GitHub → Settings → Applications → Authorized OAuth Apps → Khoi Git → **Revoke**. Đổi tài khoản hoặc đăng xuất ở **Settings** trong app.

## Mở repo

Khi chưa có repo nào, app mở trang **Home**. Bấm **+** trên thanh tab cũng ra trang này:

- Chọn repo có sẵn trong máy, hoặc **Chọn thư mục khác…** nếu repo nằm chỗ khác.
- Hoặc dán link để clone: `git@github.com:owner/repo.git` (SSH) hoặc `https://github.com/owner/repo.git` (HTTPS).

## Clone, pull, push với GitHub

Vào **Settings → Kết nối Git tới GitHub** để xem máy đang dùng được cách nào:

- **HTTPS:** đã đăng nhập ở bước trên là clone, pull, push được.
- **SSH:** cần SSH key đã thêm vào GitHub. Chưa có thì bấm **Tạo SSH key**, rồi **Thêm key lên GitHub**. Nếu báo thiếu quyền, chạy `gh auth refresh -h github.com -s admin:public_key` rồi bấm lại, hoặc bấm **Copy key** và dán ở [trang SSH keys](https://github.com/settings/ssh/new).

## Cập nhật

App kiểm tra bản mới khi mở, mỗi 30 phút, và khi bật lại cửa sổ. Khi có bản mới, dải thông báo hiện trên đầu app. Bấm **Tải**, chờ xong, rồi bấm **Cài và khởi động lại**.

| Máy | Cách cập nhật |
|---|---|
| Mac | App tự thay bản trong Applications rồi mở lại. Nếu không ghi được vào Applications, app mở file `.dmg` để bạn kéo lại và chọn **Replace**. |
| Windows | Bộ cài tự thay bản cũ. |
| Linux AppImage | File mới thay file đang chạy rồi mở lại. |
| Linux .deb | Cài lại bằng `sudo apt install ./Khoi-Git-*.deb`. |

Danh sách repo, đăng nhập và cài đặt được giữ nguyên sau khi cập nhật.

## Gỡ cài đặt

<details>
<summary><b>Mac, Windows, Linux</b></summary>

**Mac:** kéo Khoi Git trong Applications vào Thùng rác. Muốn xoá sạch dữ liệu:

```bash
rm -rf "$HOME/Library/Application Support/Khoi Git" ~/.khoi-git
```

**Windows:** gỡ trong **Settings → Apps**, rồi xoá thư mục `%USERPROFILE%\.khoi-git`.

**Linux:** xoá file AppImage, hoặc `sudo apt remove khoi-git` với bản .deb. Sau đó xoá `~/.khoi-git` và `~/.config/Khoi Git`.

</details>
