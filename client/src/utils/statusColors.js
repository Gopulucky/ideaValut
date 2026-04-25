export function getStatusClass(status) {
  switch (status?.toLowerCase()) {
    case 'captured': return 'status-captured';
    case 'exploring': return 'status-exploring';
    case 'building': return 'status-building';
    case 'done': return 'status-done';
    case 'dropped': return 'status-dropped';
    default: return 'status-captured';
  }
}
