var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next) {
  res.render('index', { title: 'Downtown Donuts' });
});

/* GET menu page. */
router.get('/menu', function(req, res, next) {
  res.render('menu', { title: 'Downtown Donuts | Menu' });
});

/* GET about page. */
router.get('/about', function(req, res, next) {
  res.render('about', { title: 'Downtown Donuts | About Us' });
});

/* GET comments page. */
router.get('/comments', function(req, res, next) {
  // Determine what comments to show and what comments to paginate
  const limit = 5; // Max 5 comments per page

  // Either multiple pages or just one!
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const offset = (page - 1) * limit;

  // Made separate for the sake of brevity later
  const sql = 'SELECT * FROM comments ORDER BY timestamp DESC, id DESC LIMIT ? OFFSET ?;';

  try {
    req.db.query(sql, [limit + 1, offset], (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return res.status(500).render('error', {error: 'Unexplained error fetching comments'});
      }

      const hasNext = results.length > limit;
      const comments = results.slice(0, limit);

      res.render('comments', {
        title: 'Downtown Donuts | Customer Comments',
        comments,
        page,
        hasNext
      });
    });
  } catch (error) {
    console.error('Error fetching items:', error);
    return res.status(500).render('error', {error: 'Unexplained error fetching comments'});
  }
});

/* CREATE comment. */
router.post('/create', function (req, res, next) {
    const { author, comment } = req.body;

    /* Ran into an error during testing: sometimes the
      body of the request doesn't get parsed as a string
      if the content doesn't look right, such as it
      being empty or filled with numbers. Don't ask me
      how that works. */
    if (typeof author !== 'string' || typeof comment !== 'string') {
      return res.status(400).render('error', {error: 'Invalid input (could not be verified as a string).'});
    }

    /* Must trim and test the content of the request
      before it is sanitized of HTML. */
    const trimmedAuthor = author.trim();
    const trimmedComment = comment.trim();
    
    // Empty request
    if (trimmedAuthor === '' || trimmedComment === '') {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment cannot be empty.'});
    }

    // Request is too short
    if (trimmedAuthor.length < 3 || trimmedComment.length < 10) {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment is too short.'});
    }

    // Request is too long
    if (trimmedAuthor.length > 32 || trimmedComment.length > 255) {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment is too long.'});
    }

    // See escapeHtml function to see how this works!
    const sanitizedAuthor = escapeHtml(trimmedAuthor);
    const sanitizedComment = escapeHtml(trimmedComment);
    const sql = 'INSERT INTO comments (author, comment) VALUES (?, ?);';

    try {
      req.db.query(sql, [sanitizedAuthor, sanitizedComment], (err, results) => {
        if (err) {
          console.error('Error adding comment:', err);
          return res.status(500).render('error', {error: 'Unexplained error adding comment'});
        }
        console.log('Comment added successfully:', results);
        res.redirect('/comments'); // Reload page after adding
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      return res.status(500).render('error', {error: 'Unexplained error adding comment'});
    }
});

/* Replace all HTML-interpretable characters
  with their escaped counterparts. It takes
  an unsafe string as a parameter then
  uses the .replace() method with some
  RegEx definitions to find any offending
  patterns. Then replaces all of them with
  escaped HTML-safe text. */
function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

module.exports = router;