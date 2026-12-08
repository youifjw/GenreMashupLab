        var GenreCounter = 1;
        var presentationCounter = 1;

        var gameplay = ["Platformer","Shooter","Hack'n'slash","Fighting","RPG","Simulator","Puzzle","Visual novel","Horror","Racing","Rhythm","Adventure"];
        var presentation = ["Metroidvania","Turn-based","Deck-builder","Party game","Arcade","Roguelite","Dungeon crawler","Point-and-click"];

        window.addEventListener("DOMContentLoaded", redraw);

        function GenreCount(x)
        {
            if (kreci) return;
            switch(x)
            {
                case 1:
                    GenreCounter +=1;
                    break;
                case -1:
                    GenreCounter -=1;
                    break;
            }

            if (GenreCounter < 1) GenreCounter = 1;
            if (GenreCounter > 5) GenreCounter = 5;

            document.getElementById("GenreCount").innerText= GenreCounter.toString();

            redraw();
        }
        function GenreCountb(x)
        {
            if (kreci) return;
            switch(x)
            {
                case 1:
                    presentationCounter +=1;
                    break;
                case -1:
                    presentationCounter -=1;
                    break;
            }

            if (presentationCounter < 0) presentationCounter = 0;
            if (presentationCounter > 5) presentationCounter = 5;

            document.getElementById("GenreCountb").innerText= presentationCounter.toString();

            redraw();
        }

        function redraw()
        {
            let d = "";

            for(let i = 0; i<GenreCounter; i++)
            {
                d += "<div id='gen"+i+"' class='genrebox'></div>";
            }

            for(let i = 0; i<presentationCounter; i++)
            {
                d += "<div id='pre"+i+"'class='presentbox'></div>";
            }

            document.getElementById("buildedGenres").innerHTML = d;
            
        }

        function losujDo(max) 
        {
            return Math.floor(Math.random() * (max + 1));
        }

        function losujBezPowtorzen(zrodlo) 
        {
            const pula = Array.isArray(zrodlo) ? [...zrodlo] : [];
            return function () 
            {
                if (pula.length === 0) return "";
                const idx = losujDo(pula.length - 1);
                const [wybrany] = pula.splice(idx, 1);
                return wybrany != null ? String(wybrany) : "";
            };
        }

        var kreci = false; // blokada na czas losowania

        function mashup()
        {
            if (kreci) return;
            kreci = true;

            const wezGameplay = losujBezPowtorzen(gameplay);
            const wezPresentation = losujBezPowtorzen(presentation);

            const sloty = [];
            for (let i = 0; i < GenreCounter; i++)
                sloty.push({ el: document.getElementById("gen" + i), pula: gameplay, wynik: wezGameplay() });
            for (let i = 0; i < presentationCounter; i++)
                sloty.push({ el: document.getElementById("pre" + i), pula: presentation, wynik: wezPresentation() });

            sloty.forEach((s, i) =>
            {
                const h = s.el.clientHeight;
                const czas = 1500 + i * 1000;   // każdy kolejny slot kręci się dłużej
                const ilosc = 12 + i * 4;      // i ma dłuższą taśmę

                // taśma: na indeksie 0 wynik, niżej losowe opcje
                const tasma = document.createElement("div");
                tasma.className = "tasma";

                for (let j = 0; j < ilosc; j++)
                {
                    const poz = document.createElement("div");
                    poz.style.height = h + "px";
                    poz.innerText = (j === 0) ? s.wynik : s.pula[losujDo(s.pula.length - 1)];
                    tasma.appendChild(poz);
                }

                s.el.innerText = "";
                s.el.appendChild(tasma);

                // start: widać ostatnią pozycję taśmy
                tasma.style.transform = "translateY(" + (-(ilosc - 1) * h) + "px)";
                tasma.offsetHeight; // wymuszenie reflow, żeby transition ruszył

                // zjazd w dół do wyniku, z wyhamowaniem na końcu
                tasma.style.transition = "transform " + czas + "ms cubic-bezier(0.15, 0.6, 0.2, 1)";
                tasma.style.transform = "translateY(0)";

                setTimeout(() =>
                {
                    s.el.innerText = s.wynik; // sprzątamy taśmę, zostaje zwykły tekst
                    if (i === sloty.length - 1) kreci = false;
                }, czas + 70);
            });
        }