# 🌸 Tesouraria UFADS — Sistema de Controle Financeiro

Sistema web desenvolvido para o **Departamento de Mulheres da UFADS** para controle completo da tesouraria.

---

## Como usar

1. Abra o arquivo `index.html` no navegador
2. Faça login com as credenciais:
   - **Usuário:** rayssa
   - **Senha:** 123456

---

## Funcionalidades

- ✅ Login seguro (admin Rayssa)
- ✅ Dashboard com resumo financeiro completo
- ✅ Controle de caixa (entradas e saídas)
- ✅ Pagamentos via PIX, dinheiro ou **misto**
- ✅ Justificativa obrigatória para saídas
- ✅ Controle de uniforme da festividade
- ✅ Controle de uniforme do pandeiro
- ✅ Módulo de vendas (pamonha, pão, etc.)
- ✅ Cadastro de congregações
- ✅ Cadastro de mulheres
- ✅ Relatórios completos por período e congregação
- ✅ Filtros em todas as telas
- ✅ Dados persistidos no localStorage
- ✅ Cálculos automáticos (total pago, saldo pendente, status)

---

## Regras de negócio implementadas

- Total pago = PIX + Dinheiro (calculado automaticamente)
- Saldo pendente = Valor total − Total pago (automático)
- Status automático: Não pago / Pago parcialmente / Pago integralmente
- Saída sem justificativa: **bloqueada pelo sistema**
- Pagamento superior ao valor total: **bloqueado pelo sistema**

---

## Tecnologias

- HTML5
- CSS3 (responsivo, sem frameworks externos)
- JavaScript puro (ES6+)
- LocalStorage para persistência de dados

---

## Estrutura de pastas

```
ufads-tesouraria/
├── index.html              # Tela de login
├── dashboard.html          # Painel principal
├── caixa.html              # Controle de caixa
├── congregacoes.html       # Gestão de congregações
├── mulheres.html           # Gestão de mulheres
├── uniforme-festividade.html
├── uniforme-pandeiro.html
├── vendas.html
├── relatorios.html
├── css/
│   └── style.css
├── js/
│   ├── utils.js            # Funções compartilhadas
│   └── sidebar.js          # Barra de navegação
└── README.md
```
