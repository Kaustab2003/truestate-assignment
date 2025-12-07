function applySorting(data, sort) {
  if (!sort) return data;

  const [field, order] = sort.split('_'); // e.g. "date_desc"
  const direction = order === 'asc' ? 1 : -1;

  const sorted = [...data];

  sorted.sort((a, b) => {
    let av;
    let bv;

    switch (field) {
      case 'date':
        av = new Date(a.date);
        bv = new Date(b.date);
        break;
      case 'quantity':
        av = a.quantity || 0;
        bv = b.quantity || 0;
        break;
      case 'name':
        av = (a.customerName || '').toLowerCase();
        bv = (b.customerName || '').toLowerCase();
        break;
      default:
        return 0;
    }

    if (av < bv) return -1 * direction;
    if (av > bv) return 1 * direction;
    return 0;
  });

  return sorted;
}

module.exports = { applySorting };
