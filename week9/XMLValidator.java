import java.io.File;
import javax.xml.XMLConstants;
import javax.xml.transform.stream.StreamSource;
import javax.xml.validation.*;

public class XMLValidator {
    public static void main(String[] args) {
        try {
            File xmlFile = new File("library.xml");
            File xsdFile = new File("library.xsd");

            SchemaFactory factory =
                SchemaFactory.newInstance(XMLConstants.W3C_XML_SCHEMA_NS_URI);

            Schema schema = factory.newSchema(xsdFile);
            Validator validator = schema.newValidator();

            validator.validate(new StreamSource(xmlFile));

            System.out.println("XML is valid against XSD");

        } catch (Exception e) {
            System.out.println("XML is NOT valid");
            System.out.println(e.getMessage());
        }
    }
}