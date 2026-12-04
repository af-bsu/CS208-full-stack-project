# CS208 Full Stack Final Project - Donut Shop Application

- Name: Amira Freeman
- GitHub: [af-bsu](https://github.com/af-bsu)
- Term: Fall 2026

## Project Description

This is my full-stack application for CS208, built with Node.js. I built a web
application for a small donut shop named Downtown Donuts that allows users to
learn about the menu or what others have said via comments left by customers.
The website was designed specifically with the brand guideline "cozy and modern"
in mind. Please read the following instructions carefully because some of
the setup only needs to be done once.

### Tech Stack

The **backend** with built with Node.js and Express to handle routing, form submissions,
and server-side logic. This includes numerous **security** checks to prevent both
SQL injection or cross-site scripting (XSS) attacks. The **frontend** is rendered
dynamically using Pug templates and styled with custom CSS. The **database** itself
uses MariaDB via `MySQL` to store and retrieve customer comments, which comes with
pre-loaded sample comments to demonstrate the capabilities of the Comments page.

## Setup Instructions

This program is best ran in a GitHub Codespace. If you are not currently using one
for installing this program, it is recommended you switch now.

MariaDB, MySQL and some sample entries will be automatically installed for you
using this script. You only need to run this script once per Codespace.

```bash
./install.sh
```

Use the following for questions that the MariaDB installer asks:

- Switch to unix_socket authentication [Y/n] n
- Change the root password? [Y/n] Y
  - Recommended password: 12345 [this is strictly for demonstration purposes!]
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

Test to make sure the database is running:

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

Test to make sure the database was created correctly:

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

## Design Decisions

To reflect the cozy and modern feel that was requested in the client brief,
I chose to keep the site as minimal but also as visually pleasing as possible,
to my ability that is. This involved using custom CSS variables throughout
the main stylesheet and using them where appropriate, to match both the theme
and feel that the client requested.

Instead of static HTML pages, I used Pug to share reusable components and create
content and layout templates. Components like the navigation bar and footer are
shared across all four required webpages. To meet accessibility standards, I
used semantic tags within these templates rather than generic div wrappers.

Rather than store all the comments in memory, I connected Express to a MariaDB
database so customer comments persists across sessions. Since a local donut
shop will probably accrue innumerous comments over time, pagination was
implemented to keep the comments page scannable and fast to load. In addition
to pagination, security measures were put in place to ensure that any given
user's input wasn't just empty, too short, or too long, the submit button
wasn't clicked more than once, and the output didn't use any HTML characters
that could lead to cross-site scripting (or XSS) attacks.

## Edge Cases

If the Express server encounters a database connection error or fails to fetch
or save comments for whatever reason, the backend catches the error using
`try/catch` blocks (or error callbacks) and passes a friendly, user-facing error
message to the Pug template instead of crashing the Node process or exposing
the raw stack trace.

Both the HTML form (with the `required` attribute) and the backend validate incoming text by calling `.trim()` on the user's submitted name and comment fields. If the
trimmed string is empty, the server rejects the submission and displays a user-
facing error detailing what went wrong.

To prevent layout distortion and database truncation errors, I enforced a strict
maximum character length on both the client side (with the `maxlength` attribute)
and the server side (with trimming and HTML-escaping). Any payload exceeding the
allowed character limit is rejected before reaching MariaDB, and the user is
notified to shorten their inputs.

To prevent duplicate comments from being inserted into the comments table when a
user repeatedly clicks the submit button, I added client-side JavaScript that listens
for the form's `submit` event and immediately disables the submit button and
updates its text to `Posting ...` while the request goes through the flow.

## Challenges & Learnings

Getting the main content area and the customer comment form to center cleanly without
breaking the alignment of other content, or worse the header and footer, took several
iterations of code. Initially, I naively applied global `text-align: center` rules,
but this caused unintended centering in the header, footer, and even form labels. I
solved this by isolating layout rules to specific containers and targetted properties.

Setting up the `downtowndonuts` database and creating sample entries proved harder
than needed, largely due to tables from previous instances of the Codespace carrying
over and not getting deleted. I used the MariaDB documentation to find how to drop a
table if it exists, so it will start fresh with sample comments each time the database
is installed and ran in a Codespace.

## Citations

[Placeholder profile picture image](https://commons.wikimedia.org/wiki/File:Portrait_Placeholder.png) - Placeholder portrait by Greasemann
[Multiple Pug documentation pages](https://pugjs.org) - Pug templates, inheritance, iteration syntax, and code rules
[Multiple MDN web documentation pages](https://developer.mozilla.org/en-US/) - HTML help, alignment properties, semantic structure, client-side form constraints, and CSS examples
[Multiple MariaDB documentation pages](https://mariadb.com/docs/) - SQL table schema design, `TIMESTAMP` formatting, and `LIMIT`/`OFFSET` queries for pagination