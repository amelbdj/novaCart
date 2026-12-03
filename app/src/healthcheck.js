async function checkHealth() {
  const port = process.env.PORT || 3000;
  const url = `http://127.0.0.1:${port}/health`;

  try {
    const response = await fetch(url);

    if (response.ok) {
      process.exit(0);
    }

    process.exit(1);
  } catch (error) {
    process.exit(1);
  }
}

checkHealth();
