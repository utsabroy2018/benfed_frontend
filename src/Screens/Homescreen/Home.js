import React, { useEffect, useState, useRef } from 'react'
import BannerSlider from '../../Components/BannerSlider'
import StatisticBox from '../../Components/StatisticBox'
import map_img from "../../Assets/images/map_real.png";
import gallery_ben from "../../Assets/images/gallery_ben.png";
import WelcomeHomeText from '../../Components/WelcomeHomeText';
import FaqPage from '../../Components/FaqPage';
import HomeThreeBox from '../../Components/HomeThreeBox';
import scroll_top from "../../Assets/images/scroll_top.png";
import FooterCus from '../../Components/FooterCus';
import { Link } from 'react-router-dom';
import { BASE_BENFED_URL, BASE_URL } from '../../routes/config';
import axios from 'axios';
import Loader from '../../Components/Loader';
// import Faq from '../../Components/Faq';
import img_ben from "../../Assets/images/img_ben.png";
import img_2_ben from "../../Assets/images/img_2_ben.png";
import img_3_ben from "../../Assets/images/ben_img_3.png";
import available from "../../Assets/images/available.jpg";

import ben_icon_a from "../../Assets/images/ben_icon_a.png";
import ben_icon_b from "../../Assets/images/ben_icon_b.png";
import ben_icon_c from "../../Assets/images/ben_icon_c.png";
import ben_icon_d from "../../Assets/images/ben_icon_d.png";

import img_ben_a from "../../Assets/images/img_ben_a.png";
import img_ben_b from "../../Assets/images/img_ben_b.png";
import img_ben_c from "../../Assets/images/img_ben_c.png";
import footer_slide from "../../Assets/images/footer_slide.png";

import award_a from "../../Assets/images/award_a.png";
import award_b from "../../Assets/images/award_b.png";
import award_c from "../../Assets/images/award_c.png";

import minister_1 from "../../Assets/images/minister_1.jpg";
import minister_1_res from "../../Assets/images/minister_1_res.jpg";
import minister_2 from "../../Assets/images/minister_2.png";

import HomeBlueCounter from '../../Components/HomeBlueCounter';
// import TabContentHome_Network from '../../Components/TabContentHome_Network';
import TabContentHome_Graph from '../../Components/TabContentHome_Graph';
import Slider from 'react-slick';
import TestPage from '../TestPage/TestPage';
import AvailableProduct from '../../Components/AvailableProduct';
// import GodownNetwork from '../../Components/GodownNetwork';
import TabContentHome_NetworkMap from '../../Components/TabContentHome_NetworkMap';
import AchievementDialog from '../../Components/AchievementDialog';
import useFetchGalleryImg from '../../Hooks/API/useFetchGalleryImg';
import useFetchTenderNotice from '../../Hooks/API/useFetchTenderNotice';
import { sortNewestFirst } from '../../Hooks/sortNewestFirst';
import { isNewNotice } from '../../Hooks/isNewNotice';
import { NoticePDFFolder, TenderPDFFolder } from '../../routes/addresses';


function Home() {
	const { getPageData, loading: noticeLoading } = useFetchTenderNotice('/Wapi/noticelst');
	const { getPageData: getTenderData, loading: tenderLoading } = useFetchTenderNotice('/Wapi/tenderlst');
	const { getPageGallData, getGalleryFolder, loading } = useFetchGalleryImg('/wapi/gallimglist');


	// const [getGalleryImage, setGalleryImage] = useState([]);
    // const [getGalleryFolder, setGalleryFolder] = useState('');
    // const [loading, setLoading] = useState(true);
	// const [loading_statis, setLoading_statis] = useState(true);
	// const [getCounterData, setCounterData] = useState('');
	// const [getAvailablePro, setAvailablePro] = useState([]);

	const [addMaster, setAddMaster] = useState(false);
	const [masterPopup, setMasterPopup] = useState("");

	const addMasterFn = (masterPopup)=>{
	setMasterPopup(masterPopup)
	setAddMaster(true)
	} 


	const sliderRef = useRef(null); 
	var settings = {
	dots: false,
	infinite: true,
	speed: 500,
	slidesToShow: 1,
	slidesToScroll: 1,
	};


	

	// const fetchGallerydata = ()=>{
	// axios.post(`${BASE_URL}/wapi/gallimglist`,
	// {
	// 	auth_key:"xxxxx",
	// }
	// // ,
	// // {
	// //     headers: {
	// //         Authorization: loginData.token,
	// //     },
	// // }
	// ).then(res => {

	// 	if(res.status == '200'){
		
	// 	if(res.data.suc > 0){
	// 	setGalleryImage(res?.data?.msg);
	// 	setGalleryFolder(res?.data?.folder);
	// 	// setPageTitle(res?.data?.title);
	// 	setLoading(false);
	// 		// setFolderLocation()
	// 		// console.log(res , 'gggggggg', res?.data?.msg);

	// 		// pageDataCheck = res.data.status;
	// 	} else {
	// 	setGalleryImage([])
	// 		// pageDataCheck = res.data.status;
	// 	}

	// 	}

	// }) 

	// }

	// const fetchCounterData = ()=>{
	// 	axios.post(`${BASE_BENFED_URL}/f_getvendor`,
	// 	// axios.post(`https://benfed.in/benfed_godown/index.php/api/f_getvendor`,	
	// 	{
	// 		auth_key:"xxxxx",
	// 	}
	// 	// ,
	// 	// {
	// 	//     headers: {
	// 	//         Authorization: loginData.token,
	// 	//     },
	// 	// }
	// 	).then(res => {
	
			

	// 		if(res.status == '200'){

	// 		// console.log(res.data.value[0].tot_branch , 'ddddddddddddd');
	// 		setCounterData(res?.data?.value[0])
	// 		// if(res.data.suc > 0){
	// 		// // set here
	// 		// setLoading(false);

	// 		// } else {
	// 		// setCounterData([])
	// 		// // pageDataCheck = res.data.status;
	// 		// }
	
	// 		}
	
	// 	}) 
	
	// 	}

	// const fetchAvailablePro = ()=>{
	// 	axios.post(`${BASE_BENFED_URL}/f_stock_api`,
	// 	// axios.post(`https://benfed.in/benfed_godown/index.php/api/f_getvendor`,	
	// 	{
	// 		auth_key:"xxxxx",
	// 	}
	// 	// ,
	// 	// {
	// 	//     headers: {
	// 	//         Authorization: loginData.token,
	// 	//     },
	// 	// }
	// 	).then(res => {
	
			
			

	// 		if(res.status == '200'){

	// 		// console.log(res.data.value, 'dddddddddgggdddd');
	// 		setAvailablePro(res?.data?.value[0])
	// 		if(res.data.suc > 0){
	// 		// set here
	// 		setLoading(false);

	// 		} else {
	// 		setAvailablePro([])
	// 		// pageDataCheck = res.data.status;
	// 		}
	
	// 		}
	
	// 	}) 
	
	// 	}
	
	
	const bottomThreeBox = [
		{
			title: 'Marketing Procurement',
			description: 'The marketing division of BENFED is mainly engaged in procurement of paddy directly from farmers of West Bengal through various eligible co-operative societies enlisted with BENFED.',
			image: img_ben,
			pageLink: '/marketing-procurement',
		},
		{
			title: 'Engineering',
			description: 'The Engineering Division of BENFED renders technical consultancy in execution of engineering projects sanctioned under different Govt. Schemes like RKVY, RIDF, State Plan, NCDC etc.',
			image: img_2_ben,
			pageLink: '/engineering',
		},
		{
			title: 'Fertilizer',
			description: 'This apex Marketing Society i.e. BENFED plays a pivotal role in supply and distribution of different chemical fertilizers in a timely manner at just price throughout the state of West Bengal.',
			image: img_3_ben,
			pageLink: '/fertilizer',
		}
	]

	// const counterBox = [
	// 	// {
	// 	// 	title: 'Established',
	// 	// 	counter: '1995',
	// 	// 	counterImg: ben_icon_a
	// 	// },
	// 	{
	// 		title: 'Branch Offices',
	// 		counter: getCounterData.tot_branch,
	// 		counterImg: ben_icon_b
	// 	},
	// 	{
	// 		title: 'Registered Societies',
	// 		counter: getCounterData.tot_soc,
	// 		counterImg: ben_icon_c
	// 	},
	// 	{
	// 		title: 'Vendors',
	// 		counter: getCounterData.tot_vendor,
	// 		counterImg: ben_icon_d
	// 	}
	// ]


	useEffect(()=>{
	// fetchGallerydata();
	// fetchCounterData();
	// fetchAvailablePro();
	},[])


	return (
		<>
			<BannerSlider />

			

			<div className="banner_minister" id="main_info_content">
	<div className="wrapper">
	
	
	<div className='col-sm-4 float-left minister_2' style={{textAlign: 'center'}}>
		<Link to="/management-desk">
		<img src={minister_2} alt=""/>
		</Link>
		</div>

	{/* <div className='col-sm-4 float-left tender_notice'>
		<div className="right_sec">
		<div className="scroll_sec_ben">
			<h2>Notice</h2>
			<div className="listNotice">
			<div className="noticeScrollMainSub">
			<marquee className="marq" height="370px" direction="up" scrollamount="4" loop="">
			{!noticeLoading && getPageData?.length > 0 ? (
				getPageData.map((item, index) => (
					<p key={index}>
						<a href={BASE_URL + '/' + NoticePDFFolder + item?.file_name} target='_blank' rel="noreferrer">
						{item?.subject?.length > 120
							? item.subject.slice(0, 120) + '...'
							: item.subject}
						</a>
					</p>
				))
			) : (
				<p>Loading notices...</p>
			)}
			</marquee>
			</div>
			</div>
			<Link to="/notice" className="view-all-link"> View All </Link>
		</div>
		</div>
	</div> */}

	<div className='col-sm-8 float-left tender_notice'>
		<div className="tender_card">
			<div className="tender_head">
				<h2><i className="fa fa-gavel" aria-hidden="true"></i> Tender</h2>
				<Link to="/tenders" className="tender_viewall">View All <i className="fa fa-angle-right" aria-hidden="true"></i></Link>
			</div>
			<div className="tender_list">
			{tenderLoading ? (
				<p className="tender_empty">Loading tenders...</p>
			) : getTenderData?.length > 0 ? (
				<marquee height="250" direction="up" scrollamount="3"
				onMouseEnter={(e) => e.currentTarget.stop?.()}
				onMouseLeave={(e) => e.currentTarget.start?.()}>
				{sortNewestFirst(getTenderData).map((item, index) => (
					<a key={index} className="tender_item" href={BASE_URL + '/' + TenderPDFFolder + item?.file_name} target='_blank' rel="noreferrer">
						<i className="fa fa-file-pdf-o tender_icon" aria-hidden="true"></i>
						<span className="tender_text">
						{item?.subject?.length > 120
							? item.subject.slice(0, 120) + '...'
							: item?.subject}
						{isNewNotice(item?.created_at) && <span className="new_badge">New</span>}
						</span>
						<i className="fa fa-download tender_download" aria-hidden="true"></i>
					</a>
				))}
				</marquee>
			) : (
				<p className="tender_empty">No tenders available</p>
			)}
			</div>
		</div>
	</div>

	</div>
	</div>

			<div className="banner_botSec_ben" id="main_info_content">
	<div className="wrapper_sm">
	
	{bottomThreeBox.map(item =>
			<HomeThreeBox
			image_thum={item.image}
			title={item.title}
			description={item.description}
			pageLink={item.pageLink}
			/>
			)}

	</div>
	</div>

	<div className="welcomeSec">
	<div className="wrapper">
		<div className="welcomeSecLeft">
		<WelcomeHomeText />
			
		</div>
		<div className="welcomeSecRight">
		
		<div className="scroll_sec_ben_home">
			<h2><i className="fa fa-cube" aria-hidden="true"></i>  Available Products  </h2>
			<div className="table_data_home">
          <table border="0" cellspacing="0" cellpadding="0">
  <thead>
    <tr>
      <th>Sl No.</th>
      <th>Product</th>
      <th>Supplier/s</th>
      <th>Available in Qty.</th>
      <th>Usages (ব্যবহার)</th>
      <th>Picture of Bag</th>
    </tr>
  </thead>
  <tbody>
    <tr>
      <td>1</td>
      <td>NEEM COATED UREA</td>
      <td>IFFCO, IPL, KRIBHCO, HURL, MATX, NFL, CIL, CFCL</td>
      <td>45 Kg Bag</td>
      <td>নাইট্রোজেন সরবরাহের মাধ্যমে, ইউরিয়া ক্লোরোফিল উৎপাদন বৃদ্ধি করে, সালোকসংশ্লেষণ বৃদ্ধি করে এবং উদ্ভিদ বৃদ্ধি ত্বরান্বিত করে, বিশেষ করে ফুল ও ফলের পর্যায়ে।</td>
      <td></td>
    </tr>

    
    
  </tbody>
</table>
</div>
			{/* <AvailableProduct rowCounter= {5} pagination= {false} searchShow= {false}/> */}
			<Link to="/available-product">View All</Link>
			{/* <img src={available} alt=""/> */}

			{/* <br/><br/>
			<h2><i className="fa fa-gavel" aria-hidden="true"></i> Announcement</h2>
			<Anouncement/>
			<a href="#">View All</a> */}
		</div>	
		
		</div>
	</div>
</div>

{/* <div class="blue_sec">
	<div class="wrapper_sm">

	
	{counterBox.map((item, index) => (
	<HomeBlueCounter
		key={index} // add the index as a key
		counter_img={item.counterImg}
		counter={item.counter}
		title={item.title}
		class_cus = {index} 
	/>
))}

	</div>
</div> */}

<div class="gallery_sec">
<div class="wrapper gallery_sec_wrap">
	<div class="event_ben">
	<div class="event_scroll_ben">
			<h2><i class="fa fa-gavel" aria-hidden="true"></i> Notice</h2>
			<ul>
			<marquee className="marq" height="370px" direction="up" scrollamount="4" loop="">
			{!loading && getPageData?.length > 0 ? (
							getPageData.map((item, index) => (
							  <li key={index}>
								<a href={BASE_URL + '/' + NoticePDFFolder + item?.file_name} target='_blank' rel="noreferrer">
								{item?.subject?.length > 120
								  ? item.subject.slice(0, 120) + '...'
								  : item.subject}
								</a>
							  </li>
							))
						  ) : (
							<p>Loading notices...</p>
						  )}
			</marquee>
			</ul>
			<Link to="/notice" className='viewAll'>View All</Link>
		</div>
	</div>
	
	<div class="gallery_sec_ben">
	<h2>Our Gallery  <Link to="/gallery">View Gallery</Link> </h2>
	<div class="gallery_sec_main">
		<div class="gallery_sec_sub">
		{loading ?(
		<Loader align = {'center'} gap = {'middle'} size = {'large'} />
		):(
		<>
		<div className='homeGallery'>
		<ul>
		{getPageGallData.slice(0, 6).map(item =>
		<li><img src={`${BASE_URL}/${getGalleryFolder}/${item.gal_img}`} alt="" /></li>
		)}
		</ul>
		</div>
		</>
		)}
	    {/* <img src="images/gallery_ben.png" alt=""/> */}
		</div>
	</div>
		
	</div>
</div>
	
</div>


<div class="slide_text_sec_ben">
	<div class="wrapper">
	<div class="slide_text_sec_ben_sub">
	<Slider ref={sliderRef} {...settings}>
	<div class="slide_text_list">
		<div class="col-sm-9 slide_img float-left"><img src={footer_slide} alt=""/></div>
		<div class="col-sm-3 float-left">
		<div class="slide_txt">
		<h2>MIC, Cooperation, Govt. of West Bengal visited BENFED</h2>	
		<p>Shri H. A. Safwi, Hon’ble Minister-In-Charge, Department of Co-operation & Inland Water Transport, Govt. of West Bengal paid a visit to BENFED Head Office on 20th July, 2012 to inaugurate “Conference on Annual Business Review”.</p>
			
		<div class="button_text">
		<button className="prev-button" onClick={() => sliderRef.current.slickPrev()}><i class="fa fa-angle-left" aria-hidden="true"></i></button>
		<button className="next-button" onClick={() => sliderRef.current.slickNext()}><i class="fa fa-angle-right" aria-hidden="true"></i></button>
		</div>
		</div>
		</div>
	</div>
	<div class="slide_text_list">
		<div class="col-sm-9 slide_img float-left"><img src={footer_slide} alt=""/></div>
		<div class="col-sm-3 float-left">
		<div class="slide_txt">
		<h2>MIC, Cooperation, Govt. of West Bengal visited BENFED</h2>	
		<p>It was indeed a pleasure for BENFED management & staffs to welcome, Shri Arup Roy, Hon’ble Minister in charge, Department of Co-operation, Govt of West Bengal on 16th February, 2017....</p>
			
		<div class="button_text">
		<button className="prev-button" onClick={() => sliderRef.current.slickPrev()}><i class="fa fa-angle-left" aria-hidden="true"></i></button>
		<button className="next-button" onClick={() => sliderRef.current.slickNext()}><i class="fa fa-angle-right" aria-hidden="true"></i></button>
		</div>
		</div>
		</div>
	</div>	
	</Slider>

	
	</div>
  </div>
</div>






	{/* <TabContentHome_Network/> */}
	<TabContentHome_NetworkMap/>
	{/* <GodownNetwork/> */}


<div className="faqSec">

<div className="section-header text-center">

	<h2 className="title">FAQs</h2>
</div>

<div className="faqs-section">
	<div className="container">
		<div className="row d-flex justify-content-center">
			<div className="col-sm-10">
				<FaqPage iconPosition={'end'} faqMax_item= {3} SlNO_need= {false}/>

				<div className="btn_sec"><Link to="/faq">View All</Link></div>

			</div>
		</div>
	</div>
</div>

</div>


<TabContentHome_Graph/>

<div class="award_sec_ben">
	<div class="award_sec_ben_left_img">
	<div class="award_sec_ben_left_img_sub">
	  <div class="wrapper_sm">
		<h2>Achievement &amp; Awards </h2>
		  
		 <div class="col-sm-4 float-left">
		  	<div class="award_box">
		    <img src={award_a} alt="" onClick={() => {addMasterFn('award_a')}} /> </div>
		   <h3>Institutional Agency Award</h3>
		 </div>
		  
		 <div class="col-sm-4 float-left">
		  	<div class="award_box">
		    <img src={award_b} alt="" onClick={() => {addMasterFn('award_b')}} /> </div>
			 <h3>PPL Award</h3>
		 </div>
		  
		 <div class="col-sm-4 float-left">
		  	<div class="award_box">
		    <img src={award_c} alt="" onClick={() => {addMasterFn('award_c')}} /> </div>
			 <h3>Aspee Award</h3>
		 </div>
		  
	  </div>
	</div>
	</div>
</div>

	<AchievementDialog
	visible={addMaster}
	onHide={() => setAddMaster(false)}
	boxName={masterPopup}
	// pdfUrl={pdfUrl}
	setAddMaster = {setAddMaster}
	// onAccountHeadAdded={fetchHeadAccountdownOption}
	/>

{/* <FooterCus /> */}


		</>
	)
}

export default Home