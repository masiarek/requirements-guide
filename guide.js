const rows = [...document.querySelectorAll('#rtm tbody tr')];
const filters = ['req','test'].map(id => document.getElementById(id));
const value = (row, index) => row.cells[index].textContent;
function render() {
  let count = 0;
  for (const row of rows) {
    row.hidden = filters.some((field, i) => field.value && field.value !== value(row, i));
    if (!row.hidden) count++;
  }
  document.getElementById('result').textContent = 'Showing ' + count + ' of ' + rows.length + ' relationships.';
}
function reset() {
  filters.forEach(field => field.value = '');
  render();
}
filters.forEach((field, i) => {
  for (const id of new Set(rows.map(row => value(row, i)))) field.add(new Option(id, id));
  field.onchange = () => {
    filters[1-i].value = '';
    render();
  };
});
document.getElementById('reset').onclick = reset;
document.getElementById('filters').hidden = false;
reset();
