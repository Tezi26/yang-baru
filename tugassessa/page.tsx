import React from 'react'
import "./malasma.css"
export default function page() {
  return (
    <div className="latarr">
    <nav className={"navbar"}>
      <div className="logo">
  <img src="telkom.png" className="fot" />
</div>
<p className='namanya'> SMK TELKOM MAKASSAR</p >
<img src="nela.jpg" className="profil" />
<p className='namanyaa'> NelaSigma</p>
<p className='namanyaa'>⏷</p>

    </nav>
      <div className="container">
  {/* Card Jurnal Mengajar */}
  <div className="card">
    {/* Header */}
    <div className="header">
      <h2>📢Jurnal Mengajar</h2>
      <div className="controls">
        <select>
          <option>XI RPL 4</option>
          <option>XI RPL 3</option>
          <option>XI RPL 2</option>
        </select>
        <input type="date" value="2025-09-29" />
      </div>
    </div>

    {/* Status Grid */}
    <div className="status-grid">
      <div className="status-section">
        <h3>Status Kehadiran</h3>
        <div className="status-items">
          <div className="status-box">
            <div className="number">0</div>
            <div className="label">Hadir</div>
          </div>
          <div className="status-box">
            <div className="number">0</div>
            <div className="label">Tidak Hadir</div>
          </div>
        </div>
      </div>

      <div className="status-section">
        <h3>Status Jurnal</h3>
        <div className="status-items">
          <div className="status-box">
            <div className="number">0</div>
            <div className="label">Belum</div>
          </div>
          <div className="status-box">
            <div className="number">0</div>
            <div className="label">Draft</div>
          </div>
          <div className="status-box">
            <div className="number">0</div>
            <div className="label">Simpan</div>
          </div>
        </div>
      </div>
    </div>
  </div>

      {/* Bagian Kanan */}
      <div className="best-teacher">
        <h3>Guru Terbaik</h3>
        <p>Mita</p>
        <img
          src="mita.jpg" className='guru' />
      </div>


    <div className="chat-card">
      <div className="chat-header">
        <h3>Sapa Guru</h3>
        <div className="chat-icons">
          <span>🔄</span>
          <span>⚙️</span>
        </div>
      </div>

      <div className="chat-messages">
        <div className="message">
          <img src="user1.jpg" alt="user" className="avatar" />
          <div className="msg-content">
            <h4>BRICKBATT⸜(｡˃ ᵕ ˂ )⸝♡</h4>
            <p>bububbb semangatt </p>
            <div className="msg-footer">
              <span>♡ 14k orang suka</span>
              <span>⏱ 2 hari yang lalu</span>
            </div>
          </div>
        </div>
    

        <div className="message">
          <img src="user2.jpg" alt="user" className="avatar" />
          <div className="msg-content">
            <h4>Mhweweeweweee</h4>
            <p>hamsyanii lopyu koko</p>
            <div className="msg-footer">
              <span>♡ 31k orang suka</span>
              <span>⏱ 2 hari yang lalu</span>
            </div>
          </div>
        </div>

        <div className="message">
          <img src="user2.jpg" alt="user" className="avatar" />
          <div className="msg-content">
            <h4>NIZAR INDOMIE</h4>
            <p>NIGERRRR NIGERRRRR</p>
            <div className="msg-footer">
              <span>♡ 31k orang suka</span>
              <span>⏱ 2 hari yang lalu</span>
            </div>
          </div>
        </div>

        <div className="message">
          <img src="user2.jpg" alt="user" className="avatar" />
          <div className="msg-content">
            <h4>AZZA</h4>
            <p>Selamat berjuang </p>
            <div className="msg-footer">
              <span>♡ 31k orang suka</span>
              <span>⏱ 2 hari yang lalu</span>
            </div>
          </div>
        </div>

        <div className="message">
          <img src="user3.jpg" alt="user" className="avatar" />
          <div className="msg-content">
            <h4>NAMIWA</h4>
            <p>Minimal punya rubux lah dekkkk</p>
            <div className="msg-footer">
              <span>♡ 19k orang suka</span>
              <span>⏱ 2 hari yang lalu</span>
            </div>
          </div>
        </div>
      </div>
      <div className="chat-input">
        <input type="text" placeholder="Ketik sesuatu ..." />
      </div>
    </div>    
    </div>
    <div className='apk'> 
      <div className='atas'>
        <p> 📢 Aplikasi</p>
      </div>
      <div className='aturr'> 
      <div className='aplikasi'> </div>
      <div className='aplikasi'> </div>
       <div className='aplikasi'> </div>
        <div className='aplikasi'> </div>
        <div className='aplikasi'> </div>
        </div>      

    </div>
    
   
    

   
    
    



    </div>
  )
}

