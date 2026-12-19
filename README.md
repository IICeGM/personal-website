# Portfolio project

โปรเจกต์สำหรับฝึก Software Engineering และ DevOps ผ่านการพัฒนาเว็บไซต์ Portfolio ปัจจุบันหน้า Home และ Projects เริ่มพัฒนาจากแบบ Figma แล้ว โดยยังใช้ข้อความตัวอย่างและยังไม่ได้เชื่อมข้อมูลจากฐานข้อมูล ส่วน hosting ยังไม่ได้กำหนด

## โครงสร้าง

- `frontend/` — React, TypeScript, Vite, Tailwind CSS และพื้นฐานสำหรับ shadcn/ui
- `backend/` — Node.js, TypeScript, Express และ PostgreSQL ผ่าน `pg`; การเปลี่ยน schema เก็บเป็น SQL migrations
- `.nvmrc` — เวอร์ชัน Node ที่ใช้เริ่มต้นโปรเจกต์

Docker Compose, GitHub Actions และ Kubernetes lab เป็นขั้นตอนถัดไป ยังไม่ได้ตั้งค่าในรอบนี้

ค่า shadcn/ui ปัจจุบัน (`radix-nova` และสี neutral) เป็นค่าเริ่มต้นชั่วคราว ไม่ใช่แบบเว็บไซต์ที่อนุมัติ เมื่อเลือกแนวทาง component แล้วอาจต้องปรับค่าและสร้าง component ใหม่ เพิ่ม component ได้จาก `frontend/` ด้วย `npx shadcn add <component>`

## เตรียมเครื่อง

ติดตั้ง Node.js 22.20.0 และ npm (ถ้าใช้ nvm ให้เรียก `nvm use` จากโฟลเดอร์นี้) แล้วติดตั้ง dependencies ของแต่ละส่วน:

```sh
cd frontend
npm ci
cd ../backend
npm ci
cd ..
```

`npm ci` ใช้เวอร์ชันจาก `package-lock.json` ให้ตรงกัน เมื่อเพิ่มหรือเปลี่ยน dependency ให้ใช้ npm ในโฟลเดอร์นั้น แล้ว commit ทั้ง `package.json` และ lockfile ที่เปลี่ยน

## เริ่มพัฒนา

เปิด terminal แยกกันสำหรับ frontend และ backend:

```sh
cd frontend
npm run dev
```

```sh
cd backend
cp .env.example .env
npm run dev
```

อ่านค่าตัวอย่างใน `backend/.env.example` และปรับสำหรับเครื่องของตนก่อนใช้ฐานข้อมูล อย่าใส่รหัสผ่านจริงในไฟล์ตัวอย่างหรือ commit `.env` ไฟล์ `.env` ถูกละเว้นโดย Git แต่ถ้าเคย commit ความลับไปแล้ว การเพิ่มลง `.gitignore` ไม่ได้ลบออกจากประวัติ Git

สำหรับฐานข้อมูล สร้าง PostgreSQL database ในเครื่องและตั้ง `DATABASE_URL` ใน `backend/.env` แล้วรัน `npm run migrate` จาก `backend/` อ่านรายละเอียด migration ใน [backend/README.md](backend/README.md)

ตรวจ TypeScript และ build ก่อนส่งงาน:

```sh
cd frontend
npm run lint
npm run build
cd ../backend
npm run typecheck
npm run build
```

## Git และการทำงานผ่าน Pull Request

ในเครื่องเริ่ม Git บน `main` แล้ว เมื่อเริ่มงานใหม่ให้สร้าง branch จาก `main` ที่อัปเดตแล้ว เช่น `git switch -c feat/portfolio-header` ทำงานเป็นชุดเล็ก ตรวจผลด้วย `git status` และ `git diff` จากนั้น `git add` เฉพาะไฟล์ที่ต้องการและใช้ `git commit -m "feat: add portfolio header"` ชื่อ commit ควรอธิบายสิ่งที่เปลี่ยนและเหตุผลในระดับที่ผู้อ่านเข้าใจ

เมื่อมี GitHub repository ที่เลือกไว้แล้ว ให้ตรวจ URL และสิทธิ์ก่อนเชื่อมด้วย `git remote add origin <repository-url>` ตรวจอีกครั้งด้วย `git remote -v` แล้ว push branch ด้วย `git push -u origin <branch-name>` เปิด Pull Request ผ่าน GitHub เพื่ออธิบายการเปลี่ยนแปลง วิธีทดสอบ และขอ review ก่อน merge จากนั้นอัปเดต `main` ในเครื่องก่อนเริ่มงานถัดไป

โปรเจกต์นี้เชื่อม GitHub repository แล้ว ตรวจ URL ปัจจุบันได้ด้วย `git remote -v` Git บันทึกชื่อและอีเมลจาก Git configuration ใน commit; ตรวจด้วย `git config user.name` และ `git config user.email` และเลือกอีเมลที่ต้องการเผยแพร่ก่อน push

## เติมข้อมูล Portfolio ของตัวเอง

แก้ข้อความและรายการผลงานทั้งหมดที่ `frontend/src/content.ts` ไฟล์เดียว:

1. ใน `portfolio` ใส่ `name`, `targetRole`, `introduction`, ข้อมูล About, สิ่งที่สนใจ, ทักษะ, เครื่องมือ และข้อความชวนติดต่อ แทนข้อความในวงเล็บเหลี่ยม
2. ใส่อีเมลใน `email` และ URL แบบเต็ม (ขึ้นต้นด้วย `https://`) ใน `githubUrl` และ `linkedinUrl` เมื่อกรอกแล้วรายการติดต่อจะกลายเป็นลิงก์อัตโนมัติ
3. ใน `projects` แก้แต่ละผลงาน: `title`, `term`, `year`, `role`, คำอธิบายสั้นสำหรับหน้า Home (`shortDescription`), เป้าหมาย (`problem`), สิ่งที่คุณลงมือทำ (`contribution`), `tools` และผลลัพธ์ (`outcome`) ตั้ง `featured: true` สำหรับผลงานที่ต้องการแสดงบนหน้า Home; `id` ของแต่ละรายการต้องไม่ซ้ำกัน ลบรายการตัวอย่างที่ยังไม่มีผลงานจริงได้ แต่ควรเหลืออย่างน้อยหนึ่งรายการ
4. ถ้ามีรูปหรือ PDF ให้วางใน `frontend/public/` แล้วตั้ง `portraitUrl`, `resumeUrl` หรือ `screenshotUrl` เป็น path เช่น `/portrait.jpg`, `/resume.pdf`, `/project-1.png` พร้อมคำอธิบายภาพใน `portraitAlt` และ `screenshotAlt` ถ้าไม่ใส่รูป เว็บจะแสดงกรอบตัวอย่างไว้ก่อน; ถ้าไม่ใส่เรซูเม่ ปุ่มจะยังถูกปิดไว้
5. จาก `frontend/` รัน `npm run dev` เพื่อตรวจหน้าจอ แล้วรัน `npm run lint` และ `npm run build` ก่อนส่งงาน

อย่าใส่รหัสผ่านหรือข้อมูลลับใน `content.ts` หรือ repository สาธารณะ หน้า Projects อ่านข้อมูลจากไฟล์นี้โดยตรง ยังไม่ได้เชื่อม backend หรือฐานข้อมูล

หากนำ frontend ไปลง static hosting ให้ตั้งค่า fallback/rewrite ของ `/projects` กลับไปที่ `index.html` เพื่อให้เปิดลิงก์ผลงานโดยตรงหรือรีเฟรชหน้านั้นได้
