import React from "react";
import {
    Accordion,
    AccordionItem,
    AccordionItemHeading,
    AccordionItemButton,
    AccordionItemPanel
} from "react-accessible-accordion";
import 'react-accessible-accordion/dist/fancy-example.css';
const AccordionComponent = () => {

    return (
        <Accordion>
            <AccordionItem>
                <AccordionItemHeading>
                    <AccordionItemButton>
                        What is a good ATS score for a resume?
                    </AccordionItemButton>
                </AccordionItemHeading>
                <AccordionItemPanel>
                    We recommend a match rate score of 75%. However, many career counselors and Jobscan users see success even with just a 65% match rate.
                    There is such a thing as an over-optimized resume. The general rule is that a higher score is better, but it might not be possible to score above 75% without overstuffing your resume with keywords.
                </AccordionItemPanel>
            </AccordionItem>
            <AccordionItem>
                <AccordionItemHeading>
                    <AccordionItemButton>
                        Do ATS scan resumes?
                    </AccordionItemButton>
                </AccordionItemHeading>
                <AccordionItemPanel>
                    Each system offers a different combination and scope of features, but ATS are primarily used to help hiring companies collect, organize, and filter applicants. That means that an ATS will scan your resume and search for certain keywords, skills, job titles, and education that the recruiter is looking for.
                    Job seekers who submit their resume and job application through an online form are interacting with an ATS.
                </AccordionItemPanel>
            </AccordionItem>
        </Accordion>
    )
}

export default AccordionComponent;