/**
 * @param {{ statistik: Object }} props
 */
export default function StatistikGrid({ statistik }) {
  const items = [
    { label: 'Jumlah Penduduk', value: statistik.penduduk.toLocaleString('id-ID') },
    { label: 'Jumlah Dusun', value: statistik.dusun },
    { label: 'Jumlah RT', value: statistik.rt },
    { label: 'Jumlah RW', value: statistik.rw },
    { label: 'Luas Wilayah', value: statistik.luas },
  ];

  return (
    <dl className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-5">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-gray-200 bg-white p-4 text-center shadow-sm"
        >
          <dd className="text-2xl font-bold text-instansi-blue">{item.value}</dd>
          <dt className="mt-1 text-xs text-gray-600">{item.label}</dt>
        </div>
      ))}
    </dl>
  );
}
