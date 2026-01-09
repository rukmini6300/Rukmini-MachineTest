import easter from '../assests/HelloEaster.png';
import winBig from '../assests/winBig.jpg';
import avatar from '../assests/avatar.jpg';
import jogo from '../assests/Jogo-1.png';
import lucky from '../assests/Lucky-1.png';
import lucky2 from '../assests/lucky-2.png'
import './account.css';
import { useState } from 'react';
export const Account = () => {
  const [formData, setFormData] = useState({
    firstName: '',
    lastName: '',
    userName: '',
    dateOfBirth: '',
    email: '',
    phoneNo: '',
  })
  const [tab, setTab] = useState('0');

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prevState) => ({
      ...prevState,
      [name]: value
    }))
  }

  const getTabData = () => {
    switch (tab) {
      case '0':
        return {
          tab: 'My Account',
          logo: avatar,
          content: ''
        }
      case '1':
        return {
          tab: 'Wallet',
          logo: jogo,
          content: 'View your balance, manage funds, and track all wallet-related activity securely.'
        }
      case '2':
        return {
          tab: 'All Tranactions',
          logo: easter,
          content: 'Access a complete history of all your incoming and outgoing transactions.'
        }
      case '3':
        return {
          tab: 'All Affilicates',
          logo: lucky,
          content: 'View and manage your affiliate network, referrals, and earnings from one dashboard.'
        }
      default:
        return {
          tab: 'My Account',
          logo: '',
          content: ''
        }
    }
  }

  const tabHandler = (e) => {
    const { id } = e.target;
    setTab(id);
  }

  return (
    <div className="my-account">
      <div className="my-account-header">
        <div className='my-account-header-left'> In Bitsky</div>
        <div className='my-account-header-right'>
          <div>
            <div className='off-market'>
              <div>
                <img src={winBig} alt='wingBig'/>
              </div>
              <div>
                <span>Off Market</span>
              </div>
            </div>
            <div className='coins'>
              <div>10000 <small>USD</small></div>
              <div>+</div>
            </div>
            <div className='profile'>
              <div>
                <img src={lucky2} alt='img' />
              </div>
              <div>
                <span>John23</span>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className='my-account-body'>
        <div className='my-account-body-container'>
          <div className='tabs-container'>
            <div className='tab'>
              <div className={`tab-child first ${tab == 0 && 'selected'}`} onClick={tabHandler} id='0'>My Account</div>
            </div>
            <div className='tab '>
              <div className={`tab-child second ${tab == 1 && 'selected'}`}onClick={tabHandler} id='1'>Wallet</div>
            </div>
            <div className='tab '>
              <div className={`tab-child third ${tab == 2 && 'selected'}`} onClick={tabHandler} id='2'>All Transactions</div>
            </div>
            <div className='tab '>
              <div className={`tab-child last ${tab == 3 && 'selected'}`} onClick={tabHandler} id='3'>My Affiliates </div>
            </div>
          </div>
          <div className='tabs-body'>
            <div className='tabs-body-header'>
              <div>
                {getTabData().tab}
              </div>
            </div>
            <div className='tabs-body-section'>
              <div className='section-image'>
                <div>
                  <div className='polygon-image'>
                    <img
                      src={getTabData().logo}
                    />
                  </div>
                  <div className='name-container'>
                    <p>
                      {
                        tab == 0 ?
                          <>
                            <span className='name-first'>First</span> Last
                            <br /> <span className='name-last'>Name</span>
                          </>
                          :
                          <span className='tab-name'>{getTabData().tab}</span>
                      }
                    </p>
                  </div>
                </div>

              </div>
              <div className='section-form'>
                {
                  tab == 0 ?
                    <>
                      <div>
                        <input
                          placeholder='First Name'
                          name='firstName'
                          onChange={handleChange}
                          value={formData.firstName}
                        />
                        <input
                          placeholder='Last Name'
                          name='lastName'
                          onChange={handleChange}
                          value={formData.lastName}
                        />
                      </div>
                      <div>
                        <input
                          placeholder='User Name'
                          name='userName'
                          onChange={handleChange}
                          value={formData.userName}
                        />
                        <input
                          placeholder='Date Of Birth'
                          name='dateOfBirth'
                          onChange={handleChange}
                          value={formData.dateOfBirth}
                        />
                      </div>
                      <div>
                        <input
                          placeholder='Email Address'
                          name='email'
                          onChange={handleChange}
                          value={formData.email}
                        />
                        <input
                          placeholder='Phone Number'
                          name='phoneNo'
                          onChange={handleChange}
                          value={formData.phoneNo}
                        />
                      </div>
                      <div>
                        <button>Play Now</button>
                      </div>
                    </>
                    :
                    <div className='form-content'>
                      {getTabData().content}
                    </div>
                }
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}