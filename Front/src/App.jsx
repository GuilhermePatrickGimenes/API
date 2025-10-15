import { useState, useEffect } from "react";
import axios from "axios";

export default function App() {
  const [carros, setCarros] = useState([]);
  const [modelo, setModelo] = useState("");
  const [ano, setAno] = useState("");
  const [marca, setMarca] = useState("");
  const [editando, setEditando] = useState(null);

  // URL base da API (ajuste a porta se necessário)
  const API_URL = "http://localhost:3000/carros";

  // 🔹 Buscar todos os carros ao carregar o componente
  useEffect(() => {
    buscarCarros();
  }, []);

  async function buscarCarros() {
    try {
      const res = await axios.get(API_URL);
      setCarros(res.data);
    } catch (erro) {
      console.error("Erro ao buscar carros:", erro);
    }
  }

  // 🔹 Criar ou atualizar um carro
  async function salvarCarro(e) {
    e.preventDefault();
    if (!modelo || !ano || !marca) {
      return alert("Preencha todos os campos!");
    }

    const dados = { modelo, ano: parseInt(ano), marca };

    try {
      if (editando) {
        await axios.put(`${API_URL}/${editando}`, dados);
        setEditando(null);
      } else {
        await axios.post(API_URL, dados);
      }

      setModelo("");
      setAno("");
      setMarca("");
      buscarCarros();
    } catch (erro) {
      console.error("Erro ao salvar carro:", erro);
    }
  }

  // 🔹 Preencher formulário para edição
  function editarCarro(carro) {
    setEditando(carro.id);
    setModelo(carro.modelo);
    setAno(carro.ano);
    setMarca(carro.marca);
  }

  // 🔹 Excluir carro
  async function deletarCarro(id) {
    if (confirm("Tem certeza que deseja excluir este carro?")) {
      try {
        await axios.delete(`${API_URL}/${id}`);
        buscarCarros();
      } catch (erro) {
        console.error("Erro ao deletar carro:", erro);
      }
    }
  }

  return (
    <div className="container" style={{ padding: "20px", fontFamily: "Arial" }}>
      <h1>🚗 Sistema de Carros</h1>

      <form onSubmit={salvarCarro} style={{ marginBottom: "20px" }}>
        <input
          type="text"
          placeholder="Modelo"
          value={modelo}
          onChange={(e) => setModelo(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Ano"
          value={ano}
          onChange={(e) => setAno(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Marca"
          value={marca}
          onChange={(e) => setMarca(e.target.value)}
          required
        />
        <button type="submit" style={{ marginLeft: "10px" }}>
          {editando ? "Atualizar Carro" : "Adicionar Carro"}
        </button>
      </form>

      <table border="1" cellPadding="8" cellSpacing="0">
        <thead>
          <tr>
            <th>ID</th>
            <th>Modelo</th>
            <th>Ano</th>
            <th>Marca</th>
            <th>Ações</th>
          </tr>
        </thead>
        <tbody>
          {carros.length > 0 ? (
            carros.map((carro) => (
              <tr key={carro.id}>
                <td>{carro.id}</td>
                <td>{carro.modelo}</td>
                <td>{carro.ano}</td>
                <td>{carro.marca}</td>
                <td>
                  <button onClick={() => editarCarro(carro)}>✏️</button>
                  <button
                    onClick={() => deletarCarro(carro.id)}
                    style={{ marginLeft: "5px" }}
                  >
                    🗑️
                  </button>
                </td>
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan="5" style={{ textAlign: "center" }}>
                Nenhum carro cadastrado
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
