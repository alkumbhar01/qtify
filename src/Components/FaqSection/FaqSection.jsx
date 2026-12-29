import * as React from 'react';
import Accordion from '@mui/material/Accordion';
import AccordionActions from '@mui/material/AccordionActions';
import AccordionSummary from '@mui/material/AccordionSummary';
import AccordionDetails from '@mui/material/AccordionDetails';
import Typography from '@mui/material/Typography';
import ExpandMoreIcon from '@mui/icons-material/ExpandMore';
import Button from '@mui/material/Button';
import { useState } from 'react';

import style from './FaqSection.module.css'

export default function FAQ({ faqs }) {
  const [expanded, setExpanded] = useState(false);

  console.log("Akshay faqs : ",faqs);
  const id = React.useId();
  return (
    <>
      <div className={style.faqTitle}>
        <Typography variant="h3">FAQs</Typography>
      </div>
      <div className={style.faqContainer}>
        { faqs &&  
          faqs.map((faq, index)=>(
            <Accordion 
            key={index}
            className={style.accordianContainer}
            disableGutters
            sx={{
              borderRadius: "12px",
              overflow: "hidden",
              mb: 2,
              "&:before": {
                display: "none",
              },
            }}
            expanded={expanded === index}
            onChange={(event, isExpanded) => {
              setExpanded(isExpanded ? index : false);
            }}>
            <AccordionSummary
              expandIcon={<ExpandMoreIcon />}
              aria-controls={`${id}-panel1-content`}
              id={`${id}-panel1-header`}
              className={style.accordionQuestion}
            >
              <Typography component="span">{faq.question}</Typography>
            </AccordionSummary>
            <AccordionDetails className={style.accordionDetail}>
              {faq.answer}
            </AccordionDetails>
          </Accordion>
          ))
        }
      </div>
    </>
  );
}
