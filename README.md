# CS208 Full Stack Final Project - Donut Shop Application

- Name: Amira Freeman
- GitHub: [https://github.com/af-bsu](https://github.com/af-bsu)
- Term: Fall 2026

## Project Description



## Installing the Application

MariaDB, MySQL and some sample entries will be automatically installed for you
using this script. You only need to run this script once per Codespace.

```bash
./install.sh
```

Use the following for questions that the MariaDB installer asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Recommended password: 12345
- Remove anonymous users? [Y/n] Y
- Disallow root login remotely? [Y/n] Y
- Remove test database and access to it? [Y/n] Y
- Reload privilege tables now? [Y/n] Y

You will be prompted for your password twice. Enter the root password you
used when installing MariaDB for both of these prompts. These are to install
MySQL, create the database and table for this project, and fill the table
with some sample entries.

## Testing the Install

### MariaDB

Test to make sure the datebase is running:

```bash
sudo service mariadb status
```

You should see something similar to what is shown below.

```bash
* /usr/bin/mariadb-admin  Ver 10.0 Distrib 10.11.13-MariaDB, for debian-linux-gnu on x86_64
Copyright (c) 2000, 2018, Oracle, MariaDB Corporation Ab and others.

Server version          10.11.13-MariaDB-0ubuntu0.24.04.1
Protocol version        10
Connection              Localhost via UNIX socket
UNIX socket             /run/mysqld/mysqld.sock
Uptime:                 10 min 23 sec

Threads: 1  Questions: 90  Slow queries: 0  Opens: 33  Open tables: 26  Queries per second avg: 0.144
```

### MySQL

Test to make sure the tables were created correctly:

```bash
mysql -u root -p -e 'show databases;'
```

You should see something similar to what is shown below.

```bash
Enter password:
+--------------------+
| Database           |
+--------------------+
| downtowndonuts     |
| information_schema |
| mysql              |
| performance_schema |
| sys                |
+--------------------+
```

## Run the Application

Start the application using the following command:

```bash
npm start
```

## Access the Application

On Codespaces, you can access the application by forwarding port 3000. Open the
forwarded port in your browser to view the application.
