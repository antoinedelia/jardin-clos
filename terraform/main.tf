terraform {
  backend "remote" {
    organization = "antoinedelia"
    workspaces {
      name = "jardin-clos"
    }
  }
}

provider "aws" {
  region = "eu-west-1"

  default_tags {
    tags = {
      Environment = "Production"
      Project     = "Jardin Clos"
    }
  }
}

provider "aws" {
  region = "us-east-1"
  alias  = "us_east_1"

  default_tags {
    tags = {
      Environment = "Production"
      Project     = "Jardin Clos"
    }
  }
}