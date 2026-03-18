// sidebar.js — injects sidebar HTML + modal de mudar senha
function injectSidebar() {
  const html = `
  <aside class="sidebar">
    <div class="sidebar-logo">
      <h1>🌸 Tesouraria<br>UFADS</h1>
      <span>Departamento de Mulheres</span>
    </div>
    <nav class="sidebar-nav">
      <div class="nav-section">Principal</div>
      <a href="dashboard.html" class="nav-link"><span class="icon">📊</span> Dashboard</a>
      <div class="nav-section">Caixa</div>
      <a href="caixa.html" class="nav-link"><span class="icon">💰</span> Controle de Caixa</a>
      <div class="nav-section">Uniformes</div>
      <a href="uniforme-festividade.html" class="nav-link"><span class="icon">👗</span> Uniforme Festividade</a>
      <a href="uniforme-pandeiro.html" class="nav-link"><span class="icon">🥁</span> Uniforme Pandeiro</a>
      <div class="nav-section">Gestão</div>
      <a href="congregacoes.html" class="nav-link"><span class="icon">⛪</span> Congregações</a>
      <a href="mulheres.html" class="nav-link"><span class="icon">👩</span> Mulheres</a>
      <a href="vendas.html" class="nav-link"><span class="icon">🛒</span> Vendas</a>
      <div class="nav-section">Relatórios</div>
      <a href="relatorios.html" class="nav-link"><span class="icon">📋</span> Relatórios</a>
    </nav>
    <div class="sidebar-footer">
      <div class="sidebar-user">
        Administradora<br>
        <strong>Rayssa</strong>
      </div>
      <button class="btn-change-pass" onclick="openChangePwdModal()">🔑 Mudar Senha</button>
      <button class="btn-logout" onclick="logout()">Sair do Sistema</button>
    </div>
  </aside>

  <!-- Modal Mudar Senha (dentro do sistema) -->
  <div class="modal-overlay" id="change-pwd-modal" style="display:none;position:fixed;inset:0;background:rgba(0,0,0,0.55);z-index:9999;align-items:center;justify-content:center;">
    <div style="background:#fff;border-radius:18px;padding:32px;width:100%;max-width:380px;box-shadow:0 20px 60px rgba(0,0,0,0.3);margin:16px;">
      <h3 style="font-family:'Playfair Display',serif;color:#4A2870;font-size:20px;margin-bottom:8px;">🔑 Mudar Senha</h3>
      <p style="font-size:13px;color:#666;margin-bottom:20px;">Informe sua senha atual e escolha uma nova senha.</p>
      <div id="cpwd-error" style="display:none;background:#FFDCDC;color:#7A1010;border-left:4px solid #C0392B;padding:10px 14px;border-radius:7px;margin-bottom:14px;font-size:13px;"></div>
      <div id="cpwd-success" style="display:none;background:#D4EDDA;color:#155724;border-left:4px solid #28A745;padding:10px 14px;border-radius:7px;margin-bottom:14px;font-size:13px;"></div>
      <div style="margin-bottom:16px;">
        <label style="font-size:13px;font-weight:600;color:#444;display:block;margin-bottom:6px;">Senha atual</label>
        <input id="cpwd-old" type="password" placeholder="Digite sua senha atual" style="width:100%;padding:11px 14px;border:1.5px solid #ddd;border-radius:9px;font-size:14px;box-sizing:border-box;font-family:'DM Sans',sans-serif;" onfocus="this.style.borderColor='#6B3FA0'" onblur="this.style.borderColor='#ddd'">
      </div>
      <div style="margin-bottom:16px;">
        <label style="font-size:13px;font-weight:600;color:#444;display:block;margin-bottom:6px;">Nova senha</label>
        <input id="cpwd-new" type="password" placeholder="Nova senha (mín. 4 caracteres)" style="width:100%;padding:11px 14px;border:1.5px solid #ddd;border-radius:9px;font-size:14px;box-sizing:border-box;font-family:'DM Sans',sans-serif;" onfocus="this.style.borderColor='#6B3FA0'" onblur="this.style.borderColor='#ddd'">
      </div>
      <div style="margin-bottom:20px;">
        <label style="font-size:13px;font-weight:600;color:#444;display:block;margin-bottom:6px;">Confirmar nova senha</label>
        <input id="cpwd-confirm" type="password" placeholder="Repita a nova senha" style="width:100%;padding:11px 14px;border:1.5px solid #ddd;border-radius:9px;font-size:14px;box-sizing:border-box;font-family:'DM Sans',sans-serif;" onfocus="this.style.borderColor='#6B3FA0'" onblur="this.style.borderColor='#ddd'">
      </div>
      <div style="display:flex;gap:10px;">
        <button onclick="closeChangePwdModal()" style="flex:1;padding:11px;background:#f0f0f0;color:#555;border:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;">Cancelar</button>
        <button onclick="doChangePwd()" style="flex:1;padding:11px;background:linear-gradient(135deg,#6B3FA0,#4A2870);color:#fff;border:none;border-radius:9px;font-size:14px;font-weight:600;cursor:pointer;font-family:'DM Sans',sans-serif;">Salvar Senha</button>
      </div>
    </div>
  </div>`;

  document.body.insertAdjacentHTML('afterbegin', html);
  setActiveNav();

  // Injetar estilo do botão mudar senha
  const style = document.createElement('style');
  style.textContent = `
    .btn-change-pass {
      width: 100%;
      padding: 8px 12px;
      background: rgba(255,255,255,0.15);
      color: rgba(255,255,255,0.9);
      border: 1px solid rgba(255,255,255,0.3);
      border-radius: 8px;
      font-size: 13px;
      font-weight: 500;
      cursor: pointer;
      font-family: 'DM Sans', sans-serif;
      transition: all 0.2s;
      margin-bottom: 8px;
      text-align: center;
    }
    .btn-change-pass:hover {
      background: rgba(255,255,255,0.25);
      border-color: rgba(255,255,255,0.5);
    }
  `;
  document.head.appendChild(style);
}

function openChangePwdModal() {
  const modal = document.getElementById('change-pwd-modal');
  modal.style.display = 'flex';
  document.getElementById('cpwd-error').style.display = 'none';
  document.getElementById('cpwd-success').style.display = 'none';
  document.getElementById('cpwd-old').value = '';
  document.getElementById('cpwd-new').value = '';
  document.getElementById('cpwd-confirm').value = '';
}

function closeChangePwdModal() {
  document.getElementById('change-pwd-modal').style.display = 'none';
}

function getPassword() {
  return localStorage.getItem('ufads_password') || '123456';
}

function doChangePwd() {
  const oldPass = document.getElementById('cpwd-old').value;
  const newPass = document.getElementById('cpwd-new').value;
  const confirmPass = document.getElementById('cpwd-confirm').value;
  const errEl = document.getElementById('cpwd-error');
  const okEl = document.getElementById('cpwd-success');
  errEl.style.display = 'none';
  okEl.style.display = 'none';

  if (oldPass !== getPassword()) {
    errEl.textContent = 'Senha atual incorreta.';
    errEl.style.display = 'block'; return;
  }
  if (newPass.length < 4) {
    errEl.textContent = 'A nova senha deve ter pelo menos 4 caracteres.';
    errEl.style.display = 'block'; return;
  }
  if (newPass !== confirmPass) {
    errEl.textContent = 'A nova senha e a confirmação não coincidem.';
    errEl.style.display = 'block'; return;
  }
  if (newPass === oldPass) {
    errEl.textContent = 'A nova senha deve ser diferente da senha atual.';
    errEl.style.display = 'block'; return;
  }

  localStorage.setItem('ufads_password', newPass);
  okEl.textContent = '✅ Senha alterada com sucesso!';
  okEl.style.display = 'block';
  setTimeout(() => closeChangePwdModal(), 1800);
}
