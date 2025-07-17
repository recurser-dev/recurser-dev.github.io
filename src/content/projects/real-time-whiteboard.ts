import type { BlogContent } from '@/content/data';

export const blogContent: BlogContent[] = [
    {
        type: 'paragraph',
        content: 'The goal of this project was to create a fluid, real-time collaborative experience. We used WebSockets to ensure low-latency communication between clients, which was critical for a natural drawing feel.'
    },
    {
        type: 'image',
        src: 'https://placehold.co/1200x675.png',
        alt: 'Whiteboard UI',
        caption: 'A snapshot of the user interface, showing various drawing tools.',
        aiHint: 'whiteboard ui'
    },
    {
        type: 'code',
        lang: 'javascript',
        content: `
const socket = new WebSocket('wss://your-websocket-server.com');

socket.onmessage = (event) => {
  const data = JSON.parse(event.data);
  if (data.type === 'draw') {
    // Logic to draw on canvas based on received coordinates
    drawOnCanvas(data.x, data.y, data.color);
  }
};

canvas.addEventListener('mousemove', (e) => {
  if (isDrawing) {
    const data = { type: 'draw', x: e.clientX, y: e.clientY, color: 'blue' };
    socket.send(JSON.stringify(data));
  }
});`
    },
    {
        type: 'paragraph',
        content: 'Handling cursor positions, different brush sizes, and colors for multiple users simultaneously was a challenge. The state is managed on the server and broadcast to all connected clients to ensure everyone sees the same canvas.'
    }
];
