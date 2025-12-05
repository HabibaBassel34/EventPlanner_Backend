const express = require("express");
const router = express.Router();
const auth = require("../middleware/auth");
const db = require("../db");

router.get("/", auth, async (req, res) => {
    try {
        const userId = req.user.id;

        const [rows] = await db.execute(
            `SELECT ea.*, e.title, e.start_datetime 
             FROM event_attendees ea
             JOIN events e ON ea.event_id = e.id
             WHERE ea.user_id = ? AND ea.status = 'invited'`,
            [userId]
        );

        res.json(rows);
    } catch (err) {
        res.status(500).json({ message: "Error fetching invitations" });
    }
});

router.put("/:eventId", auth, async (req, res) => {
  try {
    const userId = req.user.id;
    const eventId = req.params.eventId;
    const { status } = req.body;

    await db.execute(
      `UPDATE event_attendees 
       SET status = ?
       WHERE user_id = ? AND event_id = ?`,
      [status, userId, eventId]
    );

    res.json({ message: "Status updated" });
  } catch (err) {
    res.status(500).json({ message: "Error updating status" });
  }
});


module.exports = router;
