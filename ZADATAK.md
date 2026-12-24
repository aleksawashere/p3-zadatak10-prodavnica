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
   4. Stranica /proizvodi prikazuje komponentu ProductsClient, koju treba dopuniti.
5. **NAPOMENE:** Ako aplikacija nije pokrenuta u trenutku provere, zahtevi 4–8 nose 0 poena.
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

**Zahtev 1** (1 p.) Dopuniti **Dockerfile**: prvo paketi (package.json i package-lock.json), pa ostatak projekta. Dokumentovati port. Za pokretanje koristiti **npm run dev** (oblik niza).

**Zahtev 2** (3 p.) Kreirati **compose.yaml**. Naziv aplikacije je **username-prodavnica**, a servisi su web i database.

1. Servis **web**:
   1. imidž **username-web** iz Dockerfile-a, kontejner **username-app**
   2. env fajl `./env/web.env`, port iz preduslova
   3. volumeni: projekat na `/app`, i posebno `/app/node_modules` i `/app/.next`
   4. pokreće se tek kada je baza **zdrava**
2. Servis **database**:
   1. imidž **postgres:17**, kontejner **username-baza**, env fajl `./env/database.env`
   2. volumen username-pgdata:/var/lib/postgresql/data
   3. provera: pg_isready -U student -d prodavnica
3. Oba servisa su na mreži čiji je naziv eksplicitno definisan u formatu **username-mreza**.
4. U `env/web.env` (DATABASE_URL) za host postaviti ime kontejnera baze.

**Zahtev 3** (1 p.) Pokrenuti aplikaciju Docker Compose-om u **detached** modu. U kontejneru web izvršiti npm skripte **db:migrate** i **db:seed**.

### Next.js (15 poena)

**Zahtev 4** (3 p.) U tabelu **products** dodati kolonu **quantity**: ceo broj, podrazumevano 0, obavezna.

1. Generisati i primeniti migraciju u kontejneru.
2. GET /api/products vraća i quantity, a tip **ProductDto** (`src/shared/types.ts`) dobija polje quantity: number.

**Zahtev 5** (3 p.) Kreirati rutu `src/app/api/products/[id]/route.ts` sa metodom **PATCH**, koja prima quantity i menja količinu.

1. Količina nije ceo broj ili je manja od 0: **400** i poruka u polju error.
2. Proizvod ne postoji: **404** i { error: "Proizvod ne postoji" }.
3. Uspešna izmena: **200** i izmenjen proizvod.

**Zahtev 6** (3 p.) U istom fajlu dodati metodu **DELETE**, koja briše proizvod.

1. Proizvod ne postoji: **404** i { error: "Proizvod ne postoji" }.
2. Uspešno brisanje: **200** i { id }.

**Zahtev 7** (3 p.) U komponenti **ProductsClient** učitati proizvode sa /api/products pomoću **useEffect**.

1. Proizvodi se ponovo učitavaju kada se promeni stanje **reload**.
2. Dok traje učitavanje prikazati **Učitavanje...**, a ako proizvoda nema **Nema proizvoda.**

**Zahtev 8** (3 p.) Komponenti **ProductCard** dodati props quantity, onPlus, onMinus i onDelete.

1. Prikazuje **Na stanju: 5**, a za količinu 0 tekst **Rasprodato**.
2. Dugmad **+**, **-** i **Obriši** pozivaju odgovarajuće funkcije. Dugme - je isključeno (disabled) kada je količina 0.
3. ProductsClient prikazuje proizvode ovom komponentom, šalje PATCH i DELETE i posle toga ponovo učitava listu.

### Git (5 poena)

**Zahtev 9** (2 p.) Sav rad sačuvati na grani **username-resenje**, u **najmanje 3 commit-a**.

**Zahtev 10** (3 p.) Remote **origin** podesiti na svoj repozitorijum prodavnica-username i uraditi **push** grane. Poslednji commit mora biti isti lokalno i na GitHub-u.

