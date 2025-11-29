const router = require('express').Router();

router.post('/', (req, res) => {
   res.json({
       message: "Post request received",
       data: req.body
   });
});

module.exports = router;