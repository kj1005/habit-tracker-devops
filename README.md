# 📊 Habit Tracker — DevOps Deployment

A modern and interactive **Habit Tracker** web application built using HTML, CSS, and JavaScript, containerized with Docker, provisioned using Terraform, and deployed to AWS EC2 using Ansible.

The project demonstrates a complete DevOps workflow from local development to cloud deployment.

---

## 🚀 Live Deployment

The application was deployed to an AWS EC2 instance and served through Nginx.

**Application URL:**

http://3.110.27.192

> Note: The public IP may change if the EC2 instance is stopped and restarted.

---

## ✨ Features

- 📊 Habit tracking dashboard
- 📅 GitHub-style calendar heatmap
- 🔥 Habit streak tracking
- 📈 Progress statistics
- ➕ Add new habits
- ❌ Delete habits
- 🌙 Dark/light theme support
- 🎨 Custom colorful UI
- 🖼️ Custom application logo
- 📱 Responsive design
- 💾 Client-side habit data handling

---

## 🛠️ Technologies Used

### Frontend

- HTML5
- CSS3
- JavaScript

### Containerization

- Docker
- Nginx

### Infrastructure as Code

- Terraform
- AWS EC2
- AWS Security Groups

### Configuration Management

- Ansible

### Cloud

- Amazon Web Services (AWS)

### Version Control

- Git
- GitHub

---

## 🏗️ Project Architecture

```text
                    GitHub
                       │
                       │
                       ▼
              Habit Tracker Source
                       │
             ┌─────────┴─────────┐
             │                   │
             ▼                   ▼
         Terraform            Ansible
             │                   │
             ▼                   │
        AWS EC2 Instance ◄───────┘
             │
             ▼
          Docker
             │
             ▼
       Nginx Container
             │
             ▼
      Habit Tracker App
             │
             ▼
       HTTP Port 80
             │
             ▼
          Browser
