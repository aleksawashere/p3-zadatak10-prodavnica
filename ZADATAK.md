# Prodavnica – stanje na lageru

Vežba za P3: Docker 5, Next.js 15, Git 5 · Vreme za izradu: 60 minuta

## Preduslovi

1. `username` je u formatu xyaaaabbbb (x – prvo slovo imena, y – prvo slovo prezimena, aaaa – godina upisa, bbbb – broj indeksa). Primer: **pg20220043**. Gde god u tekstu piše **username**, uneti svoj.
2. Sa udaljenog repozitorijuma klonirati strukturu projekta:

   ```bash
   git clone https://github.com/aleksawashere/p3-zadatak10-prodavnica.git
   ```

3. Pre bilo kakve izmene kreirati granu **username-resenje**. Na svom GitHub nalogu kreirati **prazan javni** repozitorijum **prodavnica-username**.
4. Potrebne informacije:
   1. Port kontejnera aplikacije: 3000
   2. Port na lokalnoj mašini: 3000
   3. Kategorije, tabela products i GET /api/products već rade. Seed ubacuje 3 proizvoda.
   4. Stranica /proizvodi prikazuje komponentu ProductsClient.
5. **NAPOMENE:** Kod se **samo dopisuje** ispod komentara ZAHTEV n. Jedino se **xx00000000** zamenjuje svojim username-om. Ako aplikacija nije pokrenuta u trenutku provere, zahtevi 4–8 nose 0 poena.
6. **Uspešno urađen zadatak će imati: 1 imidž, 2 kontejnera, 1 imenovani volumen i 1 mrežu**
7. **Nakon završenog zadatka:**
   1. Pokrenuti skriptu checkit-prodavnica.sh komandom

      ```bash
      chmod +x checkit-prodavnica.sh
      sudo ./checkit-prodavnica.sh username
      ```

   2. Primer: **sudo ./checkit-prodavnica.sh pg20220043**

## Zahtevi

### Docker (5 poena)

**Zahtev 1** (1 p.) Dopuniti **Dockerfile**: instalirati pakete, dokumentovati port aplikacije i pokrenuti **npm run dev** (oblik niza).

**Zahtev 2** (3 p.) Dopuniti **compose.yaml**.

1. Umesto **xx00000000** svuda upisati svoj username, i u `compose.yaml` i u `env/web.env`.
2. Servis **web**: env fajl `./env/web.env` i port iz preduslova. Pokreće se tek kada je baza **zdrava**.
3. Servis **database**: volumen **username-pgdata** na `/var/lib/postgresql/data`. Deklarisati ga na dnu fajla.

**Zahtev 3** (1 p.) Pokrenuti aplikaciju Docker Compose-om u **detached** modu. U kontejneru web izvršiti npm skripte **db:migrate** i **db:seed**.

### Next.js (15 poena)

**Zahtev 4** (3 p.) U tabelu **products** (`src/db/schema.ts`) dodati kolonu **quantity**: ceo broj, podrazumevano 0, obavezna.

1. Generisati i primeniti migraciju u kontejneru.
2. GET /api/products vraća i quantity, a tip **ProductDto** (`src/shared/types.ts`) dobija polje quantity: number.

**Zahtev 5** (3 p.) Dopuniti **PATCH /api/products/[id]** (`src/app/api/products/[id]/route.ts`), koji menja količinu.

1. Količina nije ceo broj ili je manja od 0: **400** i poruka u polju error.
2. Proizvod ne postoji: **404** i { error: "Proizvod ne postoji" }.
3. Uspešna izmena: **200** i izmenjen proizvod.

**Zahtev 6** (3 p.) U istom fajlu dopuniti **DELETE**, koji briše proizvod.

1. Proizvod ne postoji: **404** i { error: "Proizvod ne postoji" }.
2. Uspešno brisanje: **200** i { id }.

**Zahtev 7** (3 p.) U `src/components/ProductsClient.tsx` dodati stanja **products** i **loading** i učitati proizvode.

1. Funkcija **handleLoad** poziva GET /api/products i upisuje proizvode u stanje. Poziva je **useEffect**.
2. Dok traje učitavanje prikazati **Učitavanje...**, a ako proizvoda nema **Nema proizvoda.**

**Zahtev 8** (3 p.) Komponenti **ProductCard** dodati props quantity, onPlus, onMinus i onDelete, pa njome prikazati svaki proizvod.

1. Prikazuje **Na stanju: 5**, a za količinu 0 tekst **Rasprodato**.
2. Dugmad **+**, **-** i **Obriši** pozivaju odgovarajuće funkcije. Dugme - je isključeno (disabled) kada je količina 0.
3. U ProductsClient dopuniti **changeQuantity** (šalje PATCH) i **deleteProduct** (šalje DELETE). Obe posle toga ponovo učitavaju proizvode.

### Git (5 poena)

**Zahtev 9** (2 p.) Sav rad sačuvati na grani **username-resenje**, u **najmanje 3 commit-a**.

**Zahtev 10** (3 p.) Remote **origin** podesiti na svoj repozitorijum prodavnica-username i uraditi **push** grane. Poslednji commit mora biti isti lokalno i na GitHub-u.

