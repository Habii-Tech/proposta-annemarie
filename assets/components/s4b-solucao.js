document.getElementById('slides-container').insertAdjacentHTML('beforeend', `
<!-- S4b — MOCKUP / SOLUÇÃO VISUAL -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-white" id="s4b" data-i="5">
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-[11px] font-bold tracking-[.1em] uppercase text-[#8FA398]">A solução</span>
  </div>
  <div class="flex-1 grid grid-cols-2 gap-0 pt-20 overflow-hidden">
    <!-- left -->
    <div class="s4b-left px-14 py-12 flex flex-col justify-center border-r border-[#DDE8E2]">
      <div class="text-[11px] font-bold tracking-[.1em] uppercase text-[#158A3E] mb-[14px]">Prévia do produto</div>
      <h2 class="text-[clamp(36px,4vw,54px)] font-black leading-none tracking-[-0.03em] text-[#0C1410] mb-5">A solução<br><em class="text-[#6EBF8B] not-italic">na prática.</em></h2>
      <p class="text-[16px] text-[#5C6E64] leading-[1.78] mb-[18px]">Uma plataforma web limpa e intuitiva, pensada para o dia a dia do atendimento. O aluno conduz a consulta, prescreve e organiza os documentos do paciente em um só lugar.</p>
      <div class="flex flex-col gap-3 mt-7">
        <div class="s4b-feature flex items-center gap-[14px] px-[18px] py-[14px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 11l3 3L22 4"/><path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"/></svg>
          </div>
          <div>
            <div class="text-[13px] font-bold text-[#1B5E20]">Anamnese guiada</div>
            <div class="text-[11.5px] text-[#5C6E64] mt-[2px] leading-[1.4]">Passo a passo que reproduz o método da Dra. Anne</div>
          </div>
        </div>
        <div class="s4b-feature flex items-center gap-[14px] px-[18px] py-[14px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6"/><path d="M9 13l2 2 4-4"/></svg>
          </div>
          <div>
            <div class="text-[13px] font-bold text-[#1B5E20]">Prescrições simples e especiais</div>
            <div class="text-[11.5px] text-[#5C6E64] mt-[2px] leading-[1.4]">Compostos prontos para receitas de alta recorrência</div>
          </div>
        </div>
        <div class="s4b-feature flex items-center gap-[14px] px-[18px] py-[14px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[14px]">
          <div class="w-[38px] h-[38px] flex-shrink-0 bg-gradient-to-br from-[#4CAF50] to-[#1B5E20] rounded-[10px] flex items-center justify-center shadow-[0_4px_12px_rgba(27,94,32,.25)]">
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4"/><path d="M3 4v5h5"/></svg>
          </div>
          <div>
            <div class="text-[13px] font-bold text-[#1B5E20]">Histórico &amp; exames centralizados</div>
            <div class="text-[11.5px] text-[#5C6E64] mt-[2px] leading-[1.4]">Todo o histórico do paciente em um só lugar</div>
          </div>
        </div>
      </div>
    </div>
    <!-- right -->
    <div class="s4b-right flex items-center justify-center relative overflow-hidden p-10" style="background:linear-gradient(160deg,#F5F1EA 0%,#E3E9F2 55%,#D2DBEC 100%);">
      <!-- Web app mockup — real screenshot -->
      <div style="position:relative; width:100%; max-width:560px; filter:drop-shadow(0 32px 64px rgba(27,44,74,.24));">
        <div style="border-radius:16px; overflow:hidden; background:#fff; border:1px solid #C7D2E5;">
          <!-- browser chrome -->
          <div style="height:38px; display:flex; align-items:center; gap:8px; padding:0 14px; background:#F2F4F9; border-bottom:1px solid #DCE2EE;">
            <div style="display:flex; gap:6px;">
              <span style="width:9px;height:9px;border-radius:50%;background:#FF5F57;display:block;"></span>
              <span style="width:9px;height:9px;border-radius:50%;background:#FFBD2E;display:block;"></span>
              <span style="width:9px;height:9px;border-radius:50%;background:#28C840;display:block;"></span>
            </div>
            <div style="flex:1; margin:0 10px; height:20px; background:#E8F0EB; border-radius:6px; display:flex; align-items:center; padding:0 10px;">
              <span style="font-family:'Work Sans',sans-serif; font-size:10px; color:#8FA398;">app.annemarie.com.br/anamnese</span>
            </div>
          </div>
          <!-- app screen -->
          <img src="assets/images/mockup_anne.png" alt="Plataforma Dra. Anne Marie" style="display:block; width:100%; height:auto;">
        </div>
      </div>
    </div>
  </div>
</section>
`);
