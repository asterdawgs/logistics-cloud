terraform {
  required_providers {
    aws = { source = "hashicorp/aws", version = "~> 6.0" }
  }
}
provider "aws" { region = "ap-southeast-1" }
data "aws_ami" "ubuntu" {
  most_recent = true
  owners = ["099720109477"]
  filter { name = "name" values = ["ubuntu/images/hvm-ssd/ubuntu-jammy-22.04-amd64-server-*"] }
}
resource "aws_instance" "logistics" {
  ami = data.aws_ami.ubuntu.id
  instance_type = "t3.micro"
  tags = { Name = "logistics-capstone" }
}
output "public_ip" { value = aws_instance.logistics.public_ip }
