import React from "react";
import { Tab, Tabs, TabList, TabPanel } from 'react-tabs';
import 'react-tabs/style/react-tabs.css';


const TabComponent = () => {

    return (
        <Tabs>
            <TabList>
                <Tab>Employee details</Tab>
                <Tab>Department</Tab>
            </TabList>

            <TabPanel>

                <p>
                    AI Development (Artificial Intelligence Development) is the process of building software applications, systems, or features that can perform tasks that normally require human intelligence.
                    These tasks include understanding language, recognizing images, making predictions, solving problems, generating content, and making decisions.</p>
            </TabPanel>
            <TabPanel>
                <p>Python is a high-level, general-purpose programming language widely used in AI development, Machine Learning, Data Science, backend development, automation, and scripting.
                    If you want to move towards AI development, Python is one of the most important languages to learn.</p>
            </TabPanel>
        </Tabs>
    )
}


export default TabComponent;