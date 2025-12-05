const dadosPortfolio = {
            desenhos: [
                { id: 1, titulo: "Xebec", urlImagem: "https://placehold.co/600x400/4F8A6D/C0D1C7?text=Arte+1", linkExterno: "https://pin.it/5iKyIvS39" },
                { id: 2, titulo: "Receptaculo quebrado", urlImagem: "https://placehold.co/600x400/4F8A6D/C0D1C7?text=Arte+2", linkExterno: "https://pin.it/3HaAo6zHz" },
                { id: 3, titulo: "Crazy dimond e outro stand q eu esqueci o nome", urlImagem: "https://placehold.co/600x400/4F8A6D/C0D1C7?text=Arte+3", linkExterno: "https://pin.it/5N4UXZA2T" },
                { id: 4, titulo: "Shanks", urlImagem: "https://placehold.co/600x400/4F8A6D/C0D1C7?text=Arte+4", linkExterno: "https://pin.it/7iIt7mBbl" },
            ],
        };
        let indiceDesenhoAtual = 0;

        function criarEstrelaSvg(cor) {
            return `
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="${cor}" class="w-5 h-5 mr-2">
                    <path fill-rule="evenodd" d="M10.788 3.21c.448-1.077 1.976-1.077 2.424 0l2.082 5.006 5.404.434c1.164.093 1.636 1.545.749 2.305l-4.117 3.527 1.257 5.273c.271 1.136-.964 2.033-1.96 1.425L12 18.354 7.373 21.18c-.996.608-2.231-.29-1.96-1.425l1.257-5.273-4.117-3.527c-.887-.76-.415-2.212.749-2.305l5.404-.434 2.082-5.005Z" clip-rule="evenodd" />
                </svg>
            `;
        }

        function renderizarDesenhoAtual() {
            const container = document.getElementById('carrossel-container');
            const indicador = document.getElementById('indicador-carrossel');
            
            if (!container || dadosPortfolio.desenhos.length === 0) return;

            const desenho = dadosPortfolio.desenhos[indiceDesenhoAtual];
            
            container.innerHTML = `
                <a href="${desenho.linkExterno}" target="_blank" class="block w-full h-full relative group">
                    <img src="${desenho.urlImagem}" alt="${desenho.titulo}" class="w-full h-full object-cover rounded-lg transition duration-300 group-hover:opacity-80">
                    <div class="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition duration-300">
                        <span class="text-xl font-bold text-white p-2 rounded">${desenho.titulo} (Link Externo)</span>
                    </div>
                </a>
            `;
            
            if (indicador) {
                indicador.textContent = `${indiceDesenhoAtual + 1} / ${dadosPortfolio.desenhos.length}`;
            }
        }

        function mudarDesenho(direcao) {
            indiceDesenhoAtual += direcao;
            if (indiceDesenhoAtual >= dadosPortfolio.desenhos.length) {
                indiceDesenhoAtual = 0;
            } else if (indiceDesenhoAtual < 0) {
                indiceDesenhoAtual = dadosPortfolio.desenhos.length - 1;
            }
            renderizarDesenhoAtual();
        }

        function renderizarBotoesExternos() {
            const botoesContainer = document.getElementById('botoes-externos');
            if (!botoesContainer) return;
            
            botoesContainer.innerHTML = `
                <a href="https://www.reddit.com/u/Status_Opposite3507/s/qzNBzrV1kZ" target="_blank" class="botao-link-externo rounded-xl flex items-center justify-center font-bold uppercase tracking-wider text-black w-full md:w-auto">
                    ${criarEstrelaSvg('black')}
                    Perfil no Reddit
                </a>
                <a href="https://www.instagram.com/atr_ln/" target="_blank" class="botao-link-externo rounded-xl flex items-center justify-center font-bold uppercase tracking-wider text-black w-full md:w-auto">
                    ${criarEstrelaSvg('black')}
                    Perfil no Instagram
                </a>
            `;
        }

        function mostrarPagina(idPagina) {
            document.querySelectorAll('.pagina-conteudo').forEach(pagina => {
                pagina.classList.add('hidden');
            });
            
            const paginaAtiva = document.getElementById(idPagina);
            if (paginaAtiva) {
                paginaAtiva.classList.remove('hidden');
            }

            if (idPagina === 'pagina-principal') {
                renderizarDesenhoAtual();
            } else if (idPagina === 'pagina-contato') {
                renderizarBotoesExternos();
            }
        }

        window.onload = function() {
            mostrarPagina('pagina-principal');

            document.getElementById('nav-principal').addEventListener('click', (e) => {
                e.preventDefault();
                mostrarPagina('pagina-principal');
            });
            document.getElementById('nav-contato').addEventListener('click', (e) => {
                e.preventDefault();
                mostrarPagina('pagina-contato');
            });
        };

