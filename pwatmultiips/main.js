function drawText(ctx, text, x, y, font, color = 'white', stroke = 'black') {
  ctx.font = font;
  ctx.strokeStyle = stroke;
  ctx.lineWidth = 2;
  ctx.strokeText(text, x, y);
  ctx.fillStyle = color;
  ctx.fillText(text, x, y);
}

document.getElementById('processBtn').onclick = async () => {
  const file = document.getElementById('imageInput').files[0];
  if (!file) return;

  const timeStr = document.getElementById('timeStr').value;
  const dateStr = document.getElementById('dateStr').value;
  const dayStr = document.getElementById('dayStr').value;
  const locationStr = document.getElementById('locationStr').value;

  const img = new Image();
  const url = URL.createObjectURL(file);
  img.src = url;

  img.onload = async () => {
    const canvas = document.getElementById('canvas');
    canvas.width = 960;
    canvas.height = 1280;
    const ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

    drawText(ctx, timeStr, 50, 1100, '60px Arial');
    drawText(ctx, dateStr, 270, 1100, '24px Arial');
    drawText(ctx, dayStr, 270, 1130, '20px Arial');

    const lines = locationStr.split('\n');
    lines.forEach((line, i) => {
      drawText(ctx, line, 50, 1170 + i * 28, '22px Arial');
    });

    const checkImg = new Image();
    checkImg.src = 'checkmark.png';
    await checkImg.decode();
    ctx.drawImage(checkImg, 800, 1220, 40, 40);
  }
};