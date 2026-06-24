document.getElementById("slides-container").insertAdjacentHTML(
  "beforeend",
  `
<!-- S5 — INVESTIMENTO -->
<section class="slide w-full min-h-screen relative overflow-hidden flex flex-col bg-[#F4F8F5]" id="s5" data-i="7">
  <div class="absolute top-0 left-0 right-0 h-[72px] flex items-center justify-between px-[34px] z-10 overflow-visible">
    <img src="assets/images/logotipo_branco.png" alt="Habii.tech" style="height:150px;width:auto;display:block;padding-left:0;">
    <span class="text-[11px] font-bold tracking-[.1em] uppercase text-[#8FA398]">Investimento</span>
  </div>
  <div class="flex-1 grid grid-cols-2 gap-0 pt-20">
    <!-- left -->
    <div class="px-14 py-12 flex flex-col justify-center">
      <div class="text-[11px] font-bold tracking-[.1em] uppercase text-[#158A3E] mb-[14px]">Valores</div>
      <h2 class="text-[clamp(36px,4vw,54px)] font-black leading-none tracking-[-0.03em] text-[#0C1410] mb-5">Investimento<br><em class="text-[#6EBF8B] not-italic">transparente.</em></h2>
      <p class="text-[16px] text-[#5C6E64] leading-[1.78] mb-[18px]">Sem surpresas. Você sabe exatamente o que paga e o que recebe em cada etapa do projeto.</p>
      <div class="inv-box bg-[#0C1410] rounded-[20px] p-10 mt-7 relative overflow-hidden">
        <div class="text-[11px] font-bold tracking-[.1em] uppercase text-[#1DB954] mb-[22px]">Investimento total do projeto</div>
        <div class="text-[clamp(26px,3vw,42px)] font-black text-white tracking-[-0.03em] leading-[1.15] mb-[10px]">Entrada de <em class="text-[#1DB954] not-italic">R$ 8.000</em><br>+ 4 parcelas de <em class="text-[#1DB954] not-italic">R$ 6.000</em></div>
        <div class="text-[14px] text-white/30 mb-6">Valor total: <strong class="text-white/55 font-semibold">R$ 32.000,00</strong></div>
        <div class="h-px bg-white/[0.08] mb-[18px]"></div>
        <div class="text-[12px] text-white/25 leading-[1.6]">* Não incluso domínio, hospedagem e manutenção.</div>
      </div>
    </div>
    <!-- right -->
    <div class="bg-white border-l border-[#DDE8E2] px-12 py-10 flex flex-col gap-5 justify-center">

      <!-- o que está incluído -->
      <div>
        <div class="text-[10px] font-bold tracking-[.12em] uppercase text-[#158A3E] mb-3">O que está incluído</div>
        <div class="grid grid-cols-2 gap-[8px]">
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Painel do administrador</span>
          </div>
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Área do aluno</span>
          </div>
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Anamnese &amp; prescrições</span>
          </div>
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Upload de exames</span>
          </div>
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Monetização (assinaturas)</span>
          </div>
          <div class="flex items-center gap-[10px] bg-[#F0FDF4] border border-[#BBF7D0] rounded-[12px] px-3 py-[11px]">
            <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="#158A3E" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" class="flex-shrink-0"><polyline points="20 6 9 17 4 12"/></svg>
            <span class="text-[12.5px] font-semibold text-[#1B5E20]">Landing page (bônus)</span>
          </div>
        </div>
      </div>

      <!-- custos recorrentes -->
      <div>
        <div class="text-[10px] font-bold tracking-[.12em] uppercase text-[#8FA398] mb-3">Custos adicionais recorrentes</div>
        <div class="flex flex-col gap-[8px]">
          <div class="flex items-center justify-between bg-[#F4F8F5] border border-[#DDE8E2] rounded-[14px] px-4 py-3">
            <div>
              <div class="text-[10px] font-bold tracking-[.06em] uppercase text-[#158A3E]">Sustentação (opcional)</div>
              <div class="text-[11px] text-[#5C6E64] leading-[1.5] mt-[2px]">Bugs + dependências atualizadas</div>
            </div>
            <div class="text-[16px] font-black text-[#0C1410] tracking-[-0.02em] ml-4 shrink-0">R$ 700<small class="text-[11px] font-normal text-[#8FA398]">/mês</small></div>
          </div>
     
          <div class="flex items-center justify-between bg-[#F4F8F5] border border-[#DDE8E2] rounded-[14px] px-4 py-3">
            <div>
              <div class="text-[10px] font-bold tracking-[.06em] uppercase text-[#158A3E]">Servidor Cloud</div>
              <div class="text-[11px] text-[#5C6E64] leading-[1.5] mt-[2px]">Alta disponibilidade + backups automáticos</div>
            </div>
            <div class="text-[16px] font-black text-[#0C1410] tracking-[-0.02em] ml-4 shrink-0">~$25<small class="text-[11px] font-normal text-[#8FA398]">/mês</small></div>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>
`,
);
