import { useState, useEffect } from 'react'
// ★グラフ用の部品をインポート
import { PieChart, Pie, Cell, ResponsiveContainer, Tooltip, Legend } from 'recharts';

function App() {
  const [items, setItems] = useState(() => {
    const saved = localStorage.getItem('kakeibo-data');
    return saved ? JSON.parse(saved) : [];
  });
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [category, setCategory] = useState("食費");
  const categories = ["食費", "日用品", "趣味", "交通費", "その他"];

  // ★グラフ用のデータを計算する
  const chartData = categories.map(cat => {
    const sum = items
      .filter(item => item.category === cat)
      .reduce((acc, current) => acc + current.amount, 0);
    return { name: cat, value: sum };
  }).filter(data => data.value > 0); // 0円のカテゴリーはグラフに出さない

  // グラフの色設定
  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  useEffect(() => {
    localStorage.setItem('kakeibo-data', JSON.stringify(items));
  }, [items]);

  const addItem = () => {
    if (!name || !amount) return;
    const newItem = { id: Date.now(), name, amount: parseInt(amount), category };
    setItems([...items, newItem]);
    setName(""); setAmount("");
  };

  const deleteItem = (id) => {
    setItems(items.filter(item => item.id !== id));
  };

  const total = items.reduce((sum, item) => sum + item.amount, 0);

  return (
    <div style={{ padding: '20px', maxWidth: '500px', margin: '0 auto', fontFamily: 'sans-serif' }}>
      <h1>📊 家計簿レポート</h1>
      
      <div style={{ background: '#333', color: '#fff', padding: '15px', borderRadius: '8px', marginBottom: '20px' }}>
        <p style={{ margin: 0, opacity: 0.8 }}>合計支出</p>
        <h2 style={{ margin: 0 }}>{total.toLocaleString()} 円</h2>
      </div>

      {/* ★円グラフの表示エリア */}
      {items.length > 0 && (
        <div style={{ width: '100%', height: 250, marginBottom: '20px' }}>
          <ResponsiveContainer>
            <PieChart>
              <Pie
                data={chartData}
                cx="50%" cy="50%"
                innerRadius={60} 
                outerRadius={80}
                paddingAngle={5}
                dataKey="value"
                // ★ ここを追加：ラベルを表示する設定
                label={({ name, value }) => `${name}: ${value.toLocaleString()}円`}
              >
                {chartData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
              <Legend />
            </PieChart>
          </ResponsiveContainer>
        </div>
      )}

      {/* 入力フォーム（前と同じ） */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', marginBottom: '20px', background: '#f9f9f9', padding: '15px', borderRadius: '8px' }}>
        <div style={{ display: 'flex', gap: '5px' }}>
          <select value={category} onChange={(e) => setCategory(e.target.value)} style={{ padding: '8px' }}>
            {categories.map(cat => <option key={cat} value={cat}>{cat}</option>)}
          </select>
          <input type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="品目" style={{ padding: '8px', flex: 1 }} />
        </div>
        <div style={{ display: 'flex', gap: '5px' }}>
          <input type="number" value={amount} onChange={(e) => setAmount(e.target.value)} placeholder="金額" style={{ padding: '8px', flex: 1 }} />
          <button onClick={addItem} style={{ padding: '8px 15px', background: '#4CAF50', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>追加</button>
        </div>
      </div>

      <ul style={{ listStyle: 'none', padding: 0 }}>
        {items.map(item => (
          <li key={item.id} style={{ display: 'flex', justifyContent: 'space-between', padding: '10px 0', borderBottom: '1px solid #eee' }}>
            <div>
              <span style={{ fontSize: '11px', background: '#eee', padding: '2px 5px', borderRadius: '4px', marginRight: '8px' }}>{item.category}</span>
              <span>{item.name}</span>
            </div>
            <button onClick={() => deleteItem(item.id)} style={{ background: '#ff4d4d', color: 'white', border: 'none', borderRadius: '4px', padding: '4px 8px', cursor: 'pointer' }}>削除</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;