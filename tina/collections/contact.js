/**
 * @type {import('tinacms').Collection}
 */
export default {
    label: "Location Information",
    name:"branchContact",
    path:"content/contact",
    global:true,
    format: "json",
    fields: [
        {
            type: "string",
            label: "Location Name",
            name:"branch",
            isTitle:true,
            required:true,
        },
        {
            type: "boolean",
            label: "Show on site",
            name: "active",
            description: "Inactive locations are not listed or built into the production site.",
        },
        {
            type: "rich-text",
            label: "Location Excerpt",
            description: "Optional description of this location. Use paragraph breaks for readability.",
            name:"blurb",
        },
        {
            type:"object",
            name:"contact",
            label:"Contact Information",
            fields:[
                {
                    type:"object",
                    label:"Address",
                    name:"address",
                    fields:[
                        {
                            type:"string",
                            label:"Street Address",
                            name:"streetAddress"
                        },
                        {
                            type:"string",
                            label:"Secondary Address",
                            name:"secondaryAddress"
                        },
                        {
                            type:"string",
                            label:"City",
                            name:"city"
                        },
                        {
                            type:"string",
                            label:"State",
                            name:"state"
                        },
                        {
                            type:"string",
                            label:"Zip Code",
                            name:"zipCode"
                        }
                    ]
                },
                {
                    type:"string",
                    label:"Office Phone",
                    name:"branchPhone"
                },
                {
                    type:"reference",
                    collections:['team'],
                    label:"Location Contact",
                    name:"primaryContact",
                },
//Add Project manager  and other administrator information here. The information will be used not on the contact page but other related pages like Work at YEP, Work with YEP, etc...
            ]
        },
    ],
    ui: {
        router: ({ document }) => {
            return `/contacts/${document._sys.filename}`;
        },
    },
};
