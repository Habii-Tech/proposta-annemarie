document.getElementById('slides-container').insertAdjacentHTML('beforeend', `
<!-- S3 — DORES DO CLIENTE -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-[#F4F8F5]" id="s3" data-i="3">
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-[11px] font-bold tracking-[.1em] uppercase text-[#8FA398]">Problemas identificados</span>
  </div>
  <div class="flex-1 flex flex-col pt-[88px] px-16 pb-6">
    <div class="flex items-end justify-between gap-8">
      <div>
        <div class="text-[11px] font-bold tracking-[.1em] uppercase text-[#158A3E] mb-[14px]">Diagnóstico</div>
        <h2 class="text-[clamp(36px,4vw,54px)] font-black leading-none tracking-[-0.03em] text-[#0C1410] mb-0">Os desafios<br><em class="text-[#6EBF8B] not-italic">dos alunos.</em></h2>
      </div>
      <p class="text-[15px] text-[#5C6E64] max-w-[380px] leading-[1.65] pb-1 flex-shrink-0">Sem uma ferramenta própria, os alunos da mentoria enfrentam atritos no atendimento que comprometem o resultado clínico.</p>
    </div>
    <div class="grid grid-cols-2 gap-4 mt-8 flex-1">

      <div class="sc bg-white border border-[#DDE8E2] rounded-[20px] p-7 flex flex-col gap-[14px] shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="w-11 h-11 bg-[#FFF5F5] border border-[#FECACA] rounded-[10px] flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
        </div>
        <div class="text-[16px] font-extrabold text-[#0C1410] tracking-[-0.01em] leading-[1.25]">Dificuldade em "fazer igual" à Dra. Anne</div>
        <div class="text-[14px] text-[#5C6E64] leading-[1.65]">Sem um roteiro padronizado, cada aluno conduz a consulta de um jeito. Falta um <strong class="text-[#374840] font-semibold">passo a passo de anamnese</strong> que reproduza o método da Dra. Anne.</div>
      </div>

      <div class="sc bg-white border border-[#DDE8E2] rounded-[20px] p-7 flex flex-col gap-[14px] shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="w-11 h-11 bg-[#FFF5F5] border border-[#FECACA] rounded-[10px] flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M10.5 20.5 3 13l1.5-1.5a3.5 3.5 0 0 1 5 0L13 14l5-5-3.5-3.5a3.5 3.5 0 0 1 0-5L16 0"/><path d="M14 7l3 3"/></svg>
        </div>
        <div class="text-[16px] font-extrabold text-[#0C1410] tracking-[-0.01em] leading-[1.25]">Prescrições longas e repetitivas</div>
        <div class="text-[14px] text-[#5C6E64] leading-[1.65]">Medicamentos de <strong class="text-[#374840] font-semibold">alta recorrência</strong> são prescritos manualmente a cada paciente, tornando a emissão de receitas demorada e sujeita a erros.</div>
      </div>

      <div class="sc bg-white border border-[#DDE8E2] rounded-[20px] p-7 flex flex-col gap-[14px] shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="w-11 h-11 bg-[#FFF5F5] border border-[#FECACA] rounded-[10px] flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4"/><path d="M3 4v5h5"/></svg>
        </div>
        <div class="text-[16px] font-extrabold text-[#0C1410] tracking-[-0.01em] leading-[1.25]">Falta de histórico dos pacientes</div>
        <div class="text-[14px] text-[#5C6E64] leading-[1.65]">Sem um registro centralizado, o aluno perde a evolução do paciente entre consultas — dificultando o acompanhamento e a continuidade do tratamento.</div>
      </div>

      <div class="sc bg-white border border-[#DDE8E2] rounded-[20px] p-7 flex flex-col gap-[14px] shadow-[0_4px_20px_rgba(0,0,0,.06)]">
        <div class="w-11 h-11 bg-[#FFF5F5] border border-[#FECACA] rounded-[10px] flex items-center justify-center flex-shrink-0">
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#EF4444" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M16 13H8"/><path d="M16 17H8"/><path d="M10 9H8"/></svg>
        </div>
        <div class="text-[16px] font-extrabold text-[#0C1410] tracking-[-0.01em] leading-[1.25]">Documentos descentralizados</div>
        <div class="text-[14px] text-[#5C6E64] leading-[1.65]">Exames e arquivos ficam espalhados em e-mails, WhatsApp e papel. Falta um lugar único para <strong class="text-[#374840] font-semibold">armazenar e consultar os documentos</strong> de cada paciente.</div>
      </div>

    </div>
  </div>
</section>
`);
