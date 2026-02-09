// Firebase
import { initializeApp } from "https://www.gstatic.com/firebasejs/10.13.1/firebase-app.js";
import {
  getFirestore,
  collection,
  getDocs,
  addDoc,
  deleteDoc,
  updateDoc,
  doc,
  getDoc
} from "https://www.gstatic.com/firebasejs/10.13.1/firebase-firestore.js";

//GANTI DENGAN FIREBASE CONFIG 
const firebaseConfig = {
  apiKey: "AIzaSyA2uMQ-SO6cfFcAmoKbaBNDh_N34TYU68o",
  authDomain: "insancemerlang-c6ff2.firebaseapp.com",
  projectId: "insancemerlang-c6ff2",
  storageBucket: "insancemerlang-c6ff2.firebasestorage.app",
  messagingSenderId: "996228614767",
  appId: "1:996228614767:web:715bac465789728e9b9b9a"
}

const app = initializeApp(firebaseConfig);
const db = getFirestore(app)
const musikCollection = collection(db, "musik")

// fungsi untuk menampilkan daftar siswa
export async function tampilkanDaftarMusik() {
  // ambil snapshot data dari koleksi siswa
  const snapshot = await getDocs(musikCollection)
  
  // ambil element tabel data
  const tabel = document.getElementById("tabelData")
  
  //kosongkan isi tablel 
  tabel.innerHTML = ""
  
  //loop setiap dokumen dalam snapshot
  snapshot.forEach((doc) => {
    // variabel untuk menyimpan data 
    const data = doc.data()
    const id = doc.id
    
    // buat element baris baru
    const baris = document.createElement("tr")
    
    //buat element kolom untuk nis
    const kolomJudul = document.createElement("td")
    kolomJudul.textContent = data.judul
    
    //buat element kolom untuk nama
    const kolomPenyanyi = document.createElement("td")
    kolomPenyanyi.textContent = data.penyanyi
    
    // buat kolom kelas
    const kolomPembuat = document.createElement("td")
    kolomPembuat.textContent = data.pembuat

    const kolomLink = document.createElement("td")
    kolomLink.textContent = data.link

    // buat element kolom untuk Aksi
    const kolomAksi = document.createElement("td")
    
    // buat tombol edit
    const tombolEdit = document.createElement("a")
    tombolEdit.textContent = "Edit"
    tombolEdit.href = "edit.html?id=" + id
    tombolEdit.className = "button edit"
    
    //buat tombol hapus
    const tombolHapus = document.createElement("button")
    tombolHapus.textContent = "Hapus"
    tombolHapus.className = "button delete"
    tombolHapus.onclick = async () => {
      await hapusMusik(id)
    }
    
    //tambahkan element ke dalam kolom aksi
    kolomAksi.appendChild(tombolEdit)
    kolomAksi.appendChild(tombolHapus)
    
    //tambah kolom kedalam baris
    baris.appendChild(kolomJudul)
    baris.appendChild(kolomPenyanyi)
    baris.appendChild(kolomPembuat)
    baris.appendChild(kolomLink)
    baris.appendChild(kolomAksi)
    
    //tambahkan baris kedalam tabel
    tabel.appendChild(baris) 
  })
}


//fungsi untuk menambahkan data siswa
export async function tambahDataMusik() {
  //ambil nilai dari form
  const judul = document.getElementById('judul').value
  const penyanyi = document.getElementById('penyanyi').value
  const pembuat = document.getElementById('pembuat').value
  const link = document.getaElementById('link').value
  
  
  
  //tambahkan data ke firestore
  await addDoc(musikCollection, {
    judul: judul,
    penyanyi: penyanyi,
    pembuat: pembuat,
    link: link
  })
  
  //alihkan ke halaman daftar siswa
  window.location.href = 'daftar.html'
}

//fungsi untuk menghapus data siswa
export async function hapusMusik(id) {
  if (!confirm("yakin ingin menghapus data ini?")) return
  //menghapus dokumen siswa berdasarkan id
  await deleteDoc(doc(db, "musik", id))
  
  // refresh data siswa
  await tampilkanDaftarMusik()
}


//fungsi untuk menampilkan data siswa berdasarkan id
export async function ambilDataMusik(id) {
  const docRef = doc(db, "musik", id)
  const docSnap = await getDoc(docRef)
  
  return await docSnap.data()
}

//fiungsi untuk mengubah data siswa
export async function ubahDataMusik(id, judul, penyanyi, pembuat,link) {
  await updateDoc(doc(db, "musik", id), {
    judul: judul,
    penyanyi: penyanyi,
    pembuat: pembuat,
    link :link
  })
  
  //alihlkan ke halaman daftar siswa
  window.location.href = 'daftar.html'
  // Tab to edit
}