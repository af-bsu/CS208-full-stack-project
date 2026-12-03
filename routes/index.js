var express = require('express');
var router = express.Router();

/* GET home page. */
router.get('/', function(req, res, next){
  try {
    res.render('index', { title: 'Downtown Donuts' });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

/* GET home page. */
router.get('/menu', function(req, res, next){
  try {
    res.render('menu', { title: 'Downtown Donuts | Menu' });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

/* GET home page. */
router.get('/about', function(req, res, next){
  try {
    res.render('about', { title: 'Downtown Donuts | About Us' });
  } catch (error) {
    console.error('Error fetching items:', error);
    res.status(500).send('Error fetching items');
  }
});

/* GET comments page. */
router.get('/comments', function(req, res, next){
  const limit = 5;
  const page = Math.max(1, parseInt(req.query.page, 10) || 1);
  const offset = (page - 1) * limit;
  const sql = 'SELECT * FROM comments ORDER BY timestamp DESC, id DESC LIMIT ? OFFSET ?;';

  try {
    req.db.query(sql, [limit + 1, offset], (err, results) => {
      if (err) {
        console.error('Error fetching comments:', err);
        return res.status(500).send('Error fetching comments');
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
    res.status(500).send('Error fetching items');
  }
});

router.post('/create', function (req, res, next) {
    const { author, comment } = req.body;

    if (typeof author !== 'string' || typeof comment !== 'string') {
      return res.status(400).send('Invalid input');
    }

    const trimmedAuthor = author.trim();
    const trimmedComment = comment.trim();
    
    if (trimmedAuthor === '' || trimmedComment === '') {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment cannot be empty.'});
    }

    if (trimmedAuthor.length < 3 || trimmedComment.length < 10) {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment is too short.'});
    }

    if (trimmedAuthor.length > 32 || trimmedComment.length > 255) {
      console.error('Error adding comment');
      return res.status(400).render('error', {error: 'Name or comment is too long.'});
    }

    const sanitizedAuthor = escapeHtml(trimmedAuthor);
    const sanitizedComment = escapeHtml(trimmedComment);

    try {
      req.db.query('INSERT INTO comments (author, comment) VALUES (?, ?);', [sanitizedAuthor, sanitizedComment], (err, results) => {
        if (err) {
          console.error('Error adding comment:', err);
          return res.status(500).send('Error adding comment');
        }
        console.log('Comment added successfully:', results);
        // Redirect to the home page after adding
        res.redirect('/comments');
      });
    } catch (error) {
      console.error('Error adding comment:', error);
      res.status(500).send('Error adding comment');
    }
});

function escapeHtml(unsafe) {
  return unsafe
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

module.exports = router;