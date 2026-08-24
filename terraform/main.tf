terraform {
  required_providers {
    aws = {
      source  = "hashicorp/aws"
    }
  }

  required_version = ">= 1.5.0"
}

provider "aws" {
  region = "ap-south-1"
}


# ---------------------------------------------------------
# Find the latest Ubuntu 24.04 LTS AMI in ap-south-1
# ---------------------------------------------------------

data "aws_ami" "ubuntu" {
  most_recent = true

  owners = ["099720109477"]

  filter {
    name   = "name"
    values = ["ubuntu/images/hvm-ssd-gp3/ubuntu-noble-24.04-amd64-server-*"]
  }

  filter {
    name   = "virtualization-type"
    values = ["hvm"]
  }

  filter {
    name   = "root-device-type"
    values = ["ebs"]
  }
}


# ---------------------------------------------------------
# Security Group
# ---------------------------------------------------------

resource "aws_security_group" "habit_tracker" {
  name        = "habit-tracker-security-group"
  description = "Allow SSH and HTTP access for Habit Tracker"

  # SSH
  ingress {
    description = "SSH"
    from_port   = 22
    to_port     = 22
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # HTTP
  ingress {
    description = "HTTP"
    from_port   = 80
    to_port     = 80
    protocol    = "tcp"
    cidr_blocks = ["0.0.0.0/0"]
  }

  # Outbound traffic
  egress {
    from_port   = 0
    to_port     = 0
    protocol    = "-1"
    cidr_blocks = ["0.0.0.0/0"]
  }

  tags = {
    Name = "habit-tracker-security-group"
  }
}


# ---------------------------------------------------------
# EC2 Instance
# ---------------------------------------------------------

resource "aws_instance" "habit_tracker" {
   ami = data.aws_ami.ubuntu.id

  instance_type = "t3.micro"

  key_name = "fa1-key"
  vpc_security_group_ids = [
    aws_security_group.habit_tracker.id
  ]

  root_block_device {
    volume_size = 8
    volume_type = "gp3"
  }

  tags = {
    Name = "habit-tracker-server"
  }
}


# ---------------------------------------------------------
# Outputs
# ---------------------------------------------------------

output "instance_public_ip" {
  description = "Public IP address of the Habit Tracker server"
  value       = aws_instance.habit_tracker.public_ip
}

output "instance_public_dns" {
  description = "Public DNS of the Habit Tracker server"
  value       = aws_instance.habit_tracker.public_dns
}