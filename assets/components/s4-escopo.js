document.getElementById('slides-container').insertAdjacentHTML('beforeend', `
<!-- S4 — ESCOPO -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-white" id="s4" data-i="4">
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-[11px] font-bold tracking-[.1em] uppercase text-[#8FA398]">Escopo · Plataforma</span>
  </div>
  <div class="flex-1 flex flex-col pt-[88px] px-16 pb-6">
    <div class="mb-8 flex items-end justify-between gap-8">
      <div>
        <div class="text-[11px] font-bold tracking-[.1em] uppercase text-[#158A3E] mb-[14px]">O que vamos construir</div>
        <h2 class="text-[clamp(36px,4vw,54px)] font-black leading-none tracking-[-0.03em] text-[#0C1410] mb-0">Escopo<br><em class="text-[#6EBF8B] not-italic">do projeto.</em></h2>
      </div>
      <p class="text-[15px] text-[#5C6E64] max-w-[380px] leading-[1.65] pb-1 flex-shrink-0">Uma plataforma web dividida em <strong class="text-[#1F2B23] font-semibold">duas vertentes</strong>: o painel da Dra. Anne (administrador) e a área de atendimento dos alunos.</p>
    </div>
    <div class="flex-1 grid gap-4" style="grid-template-columns: repeat(2,1fr);">

      <!-- Administrador -->
      <div class="sc bg-[#F4F8F5] border border-[#DDE8E2] rounded-[20px] flex flex-col overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="sc-head px-7 py-[26px] flex items-center gap-4 relative overflow-hidden" style="background:linear-gradient(135deg,#0D5C2E 0%,#158A3E 100%);">
          <div class="w-11 h-11 bg-white/15 border border-white/20 rounded-[11px] flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/></svg>
          </div>
          <div class="flex-1">
            <div class="text-[16px] font-extrabold text-white leading-[1.2] tracking-[-0.015em]">Administrador · Web</div>
            <div class="text-[11px] font-semibold text-white/55 mt-[5px] tracking-[.06em] uppercase">Painel da Dra. Anne</div>
          </div>
        </div>
        <div class="px-7 py-[22px] flex-1 bg-white">
          <div class="si flex items-baseline gap-3 text-[15px] text-[#374840] py-[9px] font-medium border-b border-[#E8F0EB] leading-[1.35]">Gestão de usuários — alunos da mentoria</div>
          <div class="si flex items-baseline gap-3 text-[15px] text-[#374840] py-[9px] font-medium border-b border-[#E8F0EB] leading-[1.35]">Gestão de pacientes</div>
          <div class="si flex items-baseline gap-3 text-[15px] text-[#374840] py-[9px] font-medium border-b border-[#E8F0EB] leading-[1.35]">Gestão de documentos (exames)</div>
          <div class="si flex items-baseline gap-3 text-[15px] text-[#374840] py-[9px] font-medium border-b border-[#E8F0EB] leading-[1.35]">Gestão de anamnese (modelos / passo a passo)</div>
          <div class="si grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 items-baseline text-[15px] text-[#374840] py-[11px] font-medium border-b border-[#E8F0EB] leading-[1.35]">
            <span>Gestão de medicamentos &amp; compostos</span>
            <span class="col-start-2 font-normal text-[13px] text-[#5C6E64] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[10px] px-3 py-2 leading-[1.5]">Criação dos <strong class="text-[#158A3E] font-semibold">compostos</strong> apresentados no curso. Ex.: <strong class="text-[#0C1410]">Composto do sono</strong> = B12 + C + D.</span>
          </div>
          <div class="si grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 items-baseline text-[15px] text-[#374840] py-[11px] font-medium leading-[1.35]">
            <span>Gestão de assinaturas &amp; acessos</span>
            <span class="col-start-2 font-normal text-[13px] text-[#5C6E64] leading-[1.5]">Controle de quem tem <strong class="text-[#374840] font-semibold">acesso ativo</strong> à plataforma — base da <strong class="text-[#374840] font-semibold">monetização</strong> via mensalidade dos alunos.</span>
          </div>
        </div>
      </div>

      <!-- Aluno -->
      <div class="sc bg-[#F4F8F5] border border-[#DDE8E2] rounded-[20px] flex flex-col overflow-hidden shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="sc-head px-7 py-[26px] flex items-center gap-4 relative overflow-hidden" style="background:linear-gradient(135deg,#0D5C2E 0%,#158A3E 100%);">
          <div class="w-11 h-11 bg-white/15 border border-white/20 rounded-[11px] flex items-center justify-center flex-shrink-0">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M23 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>
          </div>
          <div class="flex-1">
            <div class="text-[16px] font-extrabold text-white leading-[1.2] tracking-[-0.015em]">Aluno · Web</div>
            <div class="text-[11px] font-semibold text-white/55 mt-[5px] tracking-[.06em] uppercase">Área de atendimento</div>
          </div>
        </div>
        <div class="px-7 py-[22px] flex-1 bg-white">
          <div class="si flex items-baseline gap-3 text-[15px] text-[#374840] py-[9px] font-medium border-b border-[#E8F0EB] leading-[1.35]">Design UX/UI</div>
          <div class="si grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 items-baseline text-[15px] text-[#374840] py-[11px] font-medium border-b border-[#E8F0EB] leading-[1.35]">
            <span>Meus pacientes</span>
            <span class="col-start-2 font-normal text-[13px] text-[#5C6E64] leading-[1.5]">Cada paciente reúne <strong class="text-[#374840] font-semibold">várias prescrições</strong>, <strong class="text-[#374840] font-semibold">vários exames</strong> e <strong class="text-[#374840] font-semibold">uma anamnese</strong>.</span>
          </div>
          <div class="si grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 items-baseline text-[15px] text-[#374840] py-[11px] font-medium border-b border-[#E8F0EB] leading-[1.35]">
            <span>Minhas prescrições</span>
            <span class="col-start-2 font-normal text-[13px] text-[#5C6E64] leading-[1.5]">Emissão de receitas <strong class="text-[#374840] font-semibold">simples</strong> (fitoterápicos) e <strong class="text-[#374840] font-semibold">especiais</strong> (antibióticos).</span>
          </div>
          <div class="si grid grid-cols-[auto_1fr] gap-x-3 gap-y-2 items-baseline text-[15px] text-[#374840] py-[11px] font-medium leading-[1.35]">
            <span>Anamnese guiada</span>
            <span class="col-start-2 font-normal text-[13px] text-[#5C6E64] leading-[1.5]">Passo a passo que conduz o aluno na consulta, reproduzindo o método da Dra. Anne.</span>
          </div>
        </div>
      </div>

    </div>
  </div>
</section>
`);
