import { CookieSettings } from '../../components/Floating'
import { PageHead, Row, Rows } from '../../components/ui'

export const metadata = { title: 'Cookie Policy', description: 'What this website stores on your device, and how to change your choice.' }

export default function Cookies() {
  return <>
    <PageHead title="Cookie Policy">What this website stores on your device, and how to change it.</PageHead>
    <Rows>
      <Row title="Essential"><p>We store one item in your browser, called <code>cookie-choice</code>. It remembers whether you accepted or rejected optional cookies.</p></Row>
      <Row title="Analytics"><p>None in use at present. If we add analytics, it will run only if you have accepted optional cookies, and we will list it here.</p></Row>
      <Row title="Marketing"><p>None in use.</p></Row>
      <Row title="Accept or reject">
        <p>The cookie banner lets you accept or reject optional cookies. You can change your choice at any time.</p>
        <p><CookieSettings className="btn line" /></p>
      </Row>
      <Row title="How to switch cookies off">
        <p>Choose Reject in the cookie settings to keep optional cookies off.</p>
        <p>You can also clear stored data for this site in your browser settings.</p>
      </Row>
    </Rows>
  </>
}
