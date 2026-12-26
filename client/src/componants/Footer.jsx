import { useSettings } from "../../../shared/SettingConext";
import Loader from "../../../shared/Loader";

function Footer() {

  const { settings, loadingSettings, settingError } = useSettings()

  return (
    <footer className="foot" id="contact">
      <div className="wrap">
        <img src='/logo.png' className='logo-img' alt="logo" />
        {
          loadingSettings ? <Loader message="Loading Settings..." />
            : settingError ? <ErrorState message={settingError} onRetry={fetchSettings} />
              :
              <>
                <h3>{settings.business_name}</h3>
                <p>{settings.address}</p>
                <p>{settings.contact_1} . {settings.contact_2} . {settings.contact_3} </p>
              </>

        }

        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3326.3164217987396!2d73.0877318!3d33.5191579!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38df93855724c5dd%3A0x2bfc832defe20179!2sAlam%20Jewellers!5e0!3m2!1sen!2s!4v1794309904453!5m2!1sen!2s"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="strict-origin-when-cross-origin">
        </iframe>
        <p style={{ margin: '10px 0' }}>Prices follow the live gold rate, so please confirm on WhatsApp.<br />Making charges and polish are quoted separately.</p>

      </div>
    </footer>
  )
}

export default Footer
