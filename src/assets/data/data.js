import logo from '../images/logo.svg';
import mode_icon from '../images/theme_mode_icon.svg';
import arrow_icon from '../images/arrow_icon.svg';
import hero_top_group from '../images/group_profile.png';
import hero_banner from '../images/hero_banner.png';
import coinbase_icon from '../images/coinbase_logo.svg';
import google_icon from '../images/google_logo.svg';
import rakuten_icon from '../images/rakuten_logo.svg';
import ms_icon from '../images/microsoft_logo.svg'
import airbnb_icon from '../images/airbnb_logo.svg';
import zoom_icon from '../images/zoom_logo.svg';
import ads_icon from '../images/ads_icon.svg';
import marketing_icon from '../images/marketing_icon.svg';
import content_icon from '../images/content_icon.svg';
import social_icon from '../images/social_icon.svg';
import work_ads_analysis from '../images/work_mobile_app.png';
import dashboard from '../images/work_ads_analysis.png';
import work_fitness_app from '../images/work_fitness_app.png';
import team_member_1 from '../images/team_member_1.svg'
import team_member_2 from '../images/team_member_2.svg'
import team_member_3 from '../images/team_member_3.svg'
import team_member_4 from '../images/team_member_4.svg'
import team_member_5 from '../images/team_member_5.svg'
import team_member_6 from '../images/team_member_6.svg'
import team_member_7 from '../images/team_member_7.svg'
import team_member_8 from '../images/team_member_8.svg'
import facebook from '../images/facebook.svg';
import x from '../images/x.svg';
import insta from '../images/instagram.svg';
import linkedin from '../images/linkedin.svg';

// Navbar
const logo_icon = { href: logo, alt: 'logo' };

const links = [
    { label: 'Home', href: '#', id: 1 },
    { label: 'Services', href: '#Services', id: 2 },
    { label: 'Our work', href: '#Ourwork', id: 3 },
    { label: 'Testimonial', href: '#Testimonial', id: 4 },

];

const nav = {
    logo_icon,
    links,
    theme_icon: mode_icon,
    arrow_icon: arrow_icon,

};

// Hero section
const hero_top = {
    img: hero_top_group,
    alt: 'Members',
    msg: 'Trusted by 10k+ people'
};

const hero = {
    hero_top,
    info: 'Creating meaningful connections and turning big ideas into interactive digital experiences.',
    banner: hero_banner,
    banner_alt: 'Hero Banner'
};

// Companies slide
const companies = [
    { href: coinbase_icon, alt: 'Coinbase', id: 1 },
    { href: google_icon, alt: 'Google', id: 2 },
    { href: rakuten_icon, alt: 'Rakuten', id: 3 },
    { href: ms_icon, alt: 'Microsoft', id: 4 },
    { href: airbnb_icon, alt: 'Airbnb', id: 5 },
    { href: zoom_icon, alt: 'Zoom', id: 6 },

];

// Services [How can we help? section]
const services = [
    { logo: ads_icon, alt: 'Advertising', heading: 'Advertising', info: 'We turn bold ideas into powerful digital solutions that connect, engage...', id: 1 },
    { logo: marketing_icon, alt: 'Content marketing', heading: 'Content marketing', info: 'We turn bold ideas into powerful digital solutions that connect, engage and...', border: true, id: 2 },
    { logo: content_icon, alt: 'Content writing', heading: 'Content writing', info: 'We turn bold ideas into powerful digital solutions that connect...', id: 3 },
    { logo: social_icon, alt: 'Social media', heading: 'Social media', info: 'We turn bold ideas into powerful digital solutions that connect, engage...', id: 4 }
];

// Our works
const projects = [
    { logo: work_ads_analysis, alt: 'Mobile app marketing', heading: 'Mobile app marketing', info: 'We turn bold ideas into powerful digital solutions that connect...', id: 1 },
    { logo: dashboard, alt: 'Dashboard management', heading: 'Dashboard management', info: 'We turn bold ideas into powerful digital solutions that connect...', id: 2 },
    { logo: work_fitness_app, alt: 'Fitness app promotion', heading: 'Fitness app promotion', info: 'We turn bold ideas into powerful digital solutions that connect...', id: 3 }

];

// Team
const team = [
    { logo: team_member_1, alt: 'Haley Carter', name: 'Haley Carter', info: 'CEO & founder', id: 1 },
    { logo: team_member_2, alt: 'James Walker', name: 'James Walker', info: 'Ads manager', id: 3 },
    { logo: team_member_3, alt: 'Jessica Morgan', name: 'Jessica Morgan', info: 'Vice president', id: 4 },
    { logo: team_member_4, alt: 'Ashley Bennett', name: 'Ashley Bennett', info: 'Marketing & sales', id: 2 },
    { logo: team_member_5, alt: 'Emily Parker', name: 'Emily Parker', info: 'Content marketer', id: 5 },
    { logo: team_member_6, alt: 'Ryan Mitchell', name: 'Ryan Mitchell', info: 'Content writer', id: 6 },
    { logo: team_member_7, alt: 'Megan Brooks', name: 'Megan Brooks', info: 'Performance manager', id: 7 },
    { logo: team_member_8, alt: 'Amber Foster', name: 'Amber Foster', info: 'Senior writer', id: 8 }

];


// Footer social links
const social_links = [
    { icon: facebook, alt: 'faceboook', href: '#', id: 1},
    { icon: x, alt: 'x', href: '#', id: 2},
    { icon: insta, alt: 'instagram', href: '#', id: 3},
    { icon: linkedin, alt: 'linedin', href: '#', id: 4}
];


// Export
export default {
    logo,
    links,
    nav,
    hero,
    companies,
    services,
    projects,
    team,
    social_links
};