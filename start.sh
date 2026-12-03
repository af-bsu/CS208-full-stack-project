#!/bin/bash
sudo apt update
sudo apt install mariadb-server -y
sudo service mariadb start
sudo mysql_secure_installation
sudo mysql -u root -p < ./setup/create_table.sql
sudo mysql -u root -p < ./setup/create_sample_comments.sql
npm install
npm start