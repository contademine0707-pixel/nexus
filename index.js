const express = require('express');
const app = express();
app.use(express.json());

// Simulação de banco de dados de keys
const DATABASE = {
    'KEY-ALPHA-01': 'modulo_passador_max',
    'KEY-BETA-09': 'modulo_passador_normal',
    'KEY-GAMMA-77': 'modulo_sync_wifi',
    'KEY-DELTA-X': 'modulo_otimizador',
    'KEY-OMEGA-BYPASS': 'modulo_bypass'
};

app.post('/api/validate-key', (req, res) => {
    const { key, device_id } = req.body;
    
    // Lógica real: Aqui você consultaria seu Supabase ou Firebase
    if (DATABASE[key]) {
        res.json({ 
            success: true, 
            module: DATABASE[key],
            message: "Key aceita! Carregando módulo..." 
        });
    } else {
        res.status(403).json({ success: false, message: "Chave inválida." });
    }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));