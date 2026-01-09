import React, { useState } from 'react'
import '../App.css';
import '../Components/global.css'
import winBig from '../assests/winBig.png';
import slotMachine from '../assests/slot-machine.png';
import bitcoin1 from '../assests/bitcoin1.png'
import bitcoin2 from '../assests/bitcoin2.png'
import bitcoin3 from '../assests/bitcoin3.png';
import arrowIcon from '../assests/arrowicon.gif';
import boyImage from '../assests/boy.png';
import girlImage from '../assests/Girl.png';
import offMarketBanner from '../assests/banner2.png'
import hitRoute from '../assests/HitRoute.png';
import lucky4 from '../assests/Lucky-4.png';
import lucky2 from '../assests/lucky-2.png';
import lucky3 from '../assests/lucky-3.png';
import lucky1 from '../assests/Lucky-1.png';
import easter from '../assests/HelloEaster.png';
import jogo from '../assests/Jogo-1.png';
import joker from '../assests/Joker.png';
import journey from '../assests/journey.png';
import lady from '../assests/Lady.png';
import youtube from '../assests/youtube.png';
import instagram from '../assests/insta.png';
import chat from '../assests/chat.png';
import facebook from '../assests/facebook.png';
import whatsApp from '../assests/whatsapp.png';
import ticktok from '../assests/ticktok.png';
import '../Components/account.css';
import '../Components/mobileView.css';
const HomePage = () => {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  const handleEmailChange = (e) => {
  setEmail(e.target.value);
  setError('');
  setSuccess('');
};
const handleSubscribe = () => {
  if (!email) {
    setError('Email is required');
    return;
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    setError('Please enter a valid email');
    return;
  }

  setSuccess('Subscribed successfully!');
  setEmail('');
};

  return (
    <div className='win-header-container'>
      <div className='bitsky-header'>
        <section className=" container win-header-content">
        <div className="win-header-left">
            <span className='winBig-img'>
                <img src={winBig} alt='winImg'/>
            </span>
            <p>In Bitsky</p>
            <button className="win-playNowBtn">Play Now</button>
        </div>
        <div className="win-header-right">
          <span className='slot-machine'>
            <img src={slotMachine} alt='slot-machine'/>
          </span>
          <img src={bitcoin1} className="coin coin-1" alt="bitcoin" />
          <img src={bitcoin2} className="coin coin-2" alt="bitcoin" />
          <img src={bitcoin3} className="coin coin-3" alt="bitcoin" />
          <img src={bitcoin1} className="coin coin-4" alt="bitcoin" />
        </div>
       
      </section>
       <div className='bitsky-list'>
            <ul>
                <li>welcome to <span>Bitsky</span></li>
                <li>welcome to <span>Bitsky</span></li>
                <li><span className='arrowIcon'><img src={arrowIcon} alt='arrowIcon'/></span></li>
                <li>welcome to <span>Bitsky</span></li>
                <li>welcome to <span>Bitsky</span></li>
            </ul>
        </div>
      </div>
      <div className='bitsky-market'>
        <section className='bitsky'>
          <div className="market-left">
            <div className='market-content'>
               <div className='market-left-content'>
                 <span className='bitsky-boy'>
                    <img src={boyImage} alt='boyImage'/>
                </span>
               </div>
                <div className='markent-right-content'>
                    <span>Refer Your Friend and Earn Rewards!</span>
                    <p>Refer your friends and enjoy exclusive bonuses and discounts.</p>
                    <button className="win-playNowBtn boy-btn">Play Now</button>
                </div>
            </div>
          </div>
            <div className="market-right">
                 <div className='market-content market-girl-content'>
                <div className='market-left-contGirl'>
                    <span>Where the excitement knows no bounds</span>
                    <p>Experience unparalleled joy with our exclusive perks, from  triumphs!</p>
                    <button className="win-playNowBtn girl-btn">Play Now</button>
                </div>
                 <div className='market-right-girl'>
                 <span className='bitsky-girl'>
                    <img src={girlImage} alt='girlImage'/>
                </span>
               </div>
            </div>
            </div>
        </section>
        
      </div>
      <div className='bitsky-playoffSection'>
            <section className='bitsky-market-playOff'>
            <div className='bitsky-playoff-left'>
               <button>Play Off Market Games</button>
            </div>
            <div className='bitsky-playoff-right'>
                <span>
                    <img src={offMarketBanner} alt='off Market banner'/>
                </span>
            </div>
        </section>
    </div>
    {/* popular games section */}
    <section className='popularGame-Main'>
        <div className='popular-list container'>
            <p>Popular Games</p>
            <ul className='popularGame-list'>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={hitRoute} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
               <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={lucky4} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={lucky3} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={lucky2} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={lucky1} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={easter} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
            
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={jogo} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={joker} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={journey} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
                 <li>
                    <div className='popularList-content'>
                        <span className="heart-icon">
                          <i className="fa fa-heart-o"></i>
                        </span>
                        <span>
                            <img src={lady} alt='popularGame' />
                        </span>
                        <button className="rotate-btn">Play Now</button>
                    </div>
                </li>
            </ul>
        </div>
    </section>
    {/* subscribe section */}
    <section className='bitsky-subscribe-header'>
      <div className='bitsky-subscribe container'>
        <div className='subscribe-left'>
          <div className='subscribe-content'>
            <p>Subscribe to our news!</p> 
          <span>Please provide your email to receive regular updates on our promotions and tournaments.</span>
          <div className='inputField'>
            <i className="fa fa-envelope"></i>
            <input type='email' placeholder='Your Email Address...' value={email} onChange={handleEmailChange}/> 
          </div>
          {error && <small style={{color:'red'}}>{error}</small>}
          {success && <small style={{color:'green'}}>{success}</small>}
          <button className="win-playNowBtn" onClick={handleSubscribe}>Subscribe</button>
          </div>
        </div>
        <div className='subscribe-right'>
          <div className='subscribe-content'>
            <p>Got any questions?</p> 
          <span>Visit our FAQ section for comprehensive information on frequently asked questions.</span>
          <button className="win-playNowBtn">FAQ Page</button>
          </div>
        </div>
      </div>
    </section>
    {/* social media section */}
    <section className='socialMedia-main'>
      <div className='social-header container'>
        <div className='socail-main-content'>
          <div className ='social-overlay'>
            <div className='socialMedia-left'>
            <button className="socialMedia-btn">Social Media</button>
            <div className='follow-content'>
              <span>FOLLOW US ON</span>
              <i className="fa fa-angle-right"></i> 
              <i className="fa fa-angle-right"></i> 
            </div>
        </div>
        <div className='socailMedia-right'>
          <ul className='socialMedia-list'>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={youtube} alt='youtube' />
                </span>
                <small>Youtube</small>
              </div>
            </li>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={instagram} alt='youtube' />
                </span>
                <small>Instagram</small>
              </div>
            </li>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={chat} alt='youtube' />
                </span>
                <small>Twitch</small>
              </div>
            </li>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={facebook} alt='youtube' />
                </span>
                <small>Facebook</small>
              </div>
            </li>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={whatsApp} alt='youtube' />
                </span>
                <small>WhatsApp</small>
              </div>
            </li>
            <li>
              <div className='social-content'>
                <span className='social-icons'>
                  <img src={ticktok} alt='youtube' />
                </span>
                <small>Tik Tok</small>
              </div>
            </li>
          </ul>
        </div>
          </div>
        </div>
      </div>
        {/* footer section */}
    <footer className='bitsky-footer'>
      <ul className='container footer-list'>
        <li>
          <div className='footer-list-content'>
            <h1><i className="fa fa-btc bitcoin-icon"></i>itsky</h1>
            <span>.bet</span>
            <p>It is a long established fact that a reader will be distracted by the readable content of a page when looking at its layout.</p>
          </div>
        </li>
        <li>
          <div className='footer-list-content'>
            <h5>Platform</h5>
            <ul className='footer-List-content'>
              <li><a href='#'>Casino</a></li>
              <li><a href='#'>Sportsbook</a></li>
              <li><a href='#'>FAQ</a></li>
            </ul>
          </div>
        </li>
        <li>
          <div className='footer-list-content'>
            <h5>About us</h5>
            <ul className='footer-List-content'>
              <li><a href='#'>About Us</a></li>
              <li><a href='#'>Privacy Policy</a></li>
              <li><a href='#'>Terms and Conditions</a></li>
              <li><a href='#'>How To Play</a></li>
            </ul>
          </div>
        </li>
        <li>
          <div className='footer-list-content'>
            <h5>Contact</h5>
            <ul className='footer-List-content'>
              <li>Support: <small>support@bitsky.com</small></li>
              <li>Partners:<small>partners@bitsky.com</small></li>
              <li>Legal:<small>legal@bitsky.com</small></li>
              <li>
                <ul className='social-links'>
                  <li><a href='#' className='twitter'><i class="fa fa-twitter" style={{color:'#fff'}}></i></a></li>
                  <li><a href='#' className='instagram'><i class="fa fa-instagram" style={{color:'#fff'}}></i></a></li>
                  <li><a href='#' className='twitter'><i class="fa fa-twitter" style={{color:'#fff'}}></i></a></li>
                  <li><a href='#' className='instagram'><i class="fa fa-instagram" style={{color:'#fff'}}></i></a></li>
                  <li><a href='#' className='youtube'><i class="fa fa-youtube-play" style={{color:'#fff'}}></i></a></li>
                </ul>
              </li>
            </ul>
          </div>
        </li>
      </ul>
      <div className='copyRights container'>
        <p>2024 Bitsky.bet, All Rights Reserved</p>
      </div>
    </footer>
    </section>
  
    </div>
  )
}

export default HomePage
