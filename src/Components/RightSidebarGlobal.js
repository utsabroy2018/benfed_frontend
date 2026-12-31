import React from 'react'
import Tenders from './Tenders'
import { Link } from 'react-router-dom'
import useFetchTenderNotice from '../Hooks/API/useFetchTenderNotice';
import { isNewNotice } from '../Hooks/isNewNotice';
import { sortNewestFirst } from '../Hooks/sortNewestFirst';
import { NoticePDFFolder } from '../routes/addresses';
import { BASE_URL } from '../routes/config';

function RightSidebarGlobal() {
	const { getPageData, loading } = useFetchTenderNotice('/Wapi/noticelst');

    const _tender_WordCount= 5;
    
  return (
    <>
    <div className="right_sec notice_sec">
        {/* <QuickLinkRight/> */}
        {/* <SearchBox/> */}

        <div className="tender_card">
          <div className="tender_head">
            <h2><i className="fa fa-bullhorn" aria-hidden="true"></i> Notice</h2>
            <Link to="/notice" className="tender_viewall">View All <i className="fa fa-angle-right" aria-hidden="true"></i></Link>
          </div>
          <div className="tender_list">
            {loading ? (
              <p className="tender_empty">Loading notices...</p>
            ) : getPageData?.length > 0 ? (
              <marquee height="370" direction="up" scrollamount="4"
                onMouseEnter={(e) => e.currentTarget.stop?.()}
                onMouseLeave={(e) => e.currentTarget.start?.()}>
                {sortNewestFirst(getPageData).map((item, index) => (
                  <a key={index} className="tender_item" href={BASE_URL + '/' + NoticePDFFolder + item?.file_name} target='_blank' rel="noreferrer">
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
              <p className="tender_empty">No notices available</p>
            )}
          </div>
        </div>
    </div>
    </>
  )
}

export default RightSidebarGlobal