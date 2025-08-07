const fetchPickups = async () => {
  try {
    const url = new URL('/api/proxy', window.location.origin);
    url.searchParams.append('endpoint', 'pickups');
    url.searchParams.append('_skip', '0');
    url.searchParams.append('_limit', '1000000');
    url.searchParams.append('status', 'fulfilled');
    url.searchParams.append('_sort', '-timestamps.updated');

    const response = await fetch(url);
    const data = await response.json();

    if (data.data?.data) {
      setFulfilledPickups(data.data.data);
    } else {
      setFulfilledPickups([]);
    }
  } catch (err) {
    console.error('Fetch pickups error:', err);
  }
};