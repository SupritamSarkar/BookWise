export const LeftContent = () => {
    return <div className="px-4">
        <div className="my-2 flex flex-col gap-2">
            <h1><span className="text-orange-400" >For help and support</span>, you contact the below numbers/email</h1>
            <p>+91 9921722163</p>
            <p>+91 9921722163</p>

            <p>bian@gmail.com</p>

        </div>
        <AccordionDemo />
    </div>
}


import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion"

export function AccordionDemo() {
    return (
        <Accordion
            type="single"
            collapsible
            className="w-full"
            defaultValue="item-1"
        >
            <AccordionItem value="item-1">
                <AccordionTrigger>Product Information</AccordionTrigger>
                <AccordionContent className="flex flex-col gap-4 text-balance">
                    <p>
                        Our flagship product combines cutting-edge technology with sleek
                        design. Built with premium materials, it offers unparalleled
                        performance and reliability.
                    </p>
                    <p>
                        Key features include advanced processing capabilities, and an
                        intuitive user interface designed for both beginners and experts.
                    </p>
                </AccordionContent>
            </AccordionItem>


        </Accordion>
    )
}
