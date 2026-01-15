import { Router } from 'express';

export const router = Router();

router.get('/', (req, res) => {
    res.json({ message: 'Welcome to Kaayoo API' });
});

// Example route for contact form submission
router.post('/contact', (req, res) => {
    const { name, email, message } = req.body;
    // TODO: Implement actual email sending or database storage
    console.log('Received contact form:', { name, email, message });
    res.json({ success: true, message: 'Message received' });
});
