<?xml version="1.0" encoding="UTF-8"?>

<xsl:stylesheet xmlns:xsl="http://www.w3.org/1999/XSL/Transform" version="1.0">

<xsl:template match="/">

<html>
<body>

<h2>Bookstore</h2>

<table border="1">
<tr>
    <th>Title</th>
    <th>Author</th>
    <th>Year</th>
    <th>Price</th>
</tr>

<xsl:for-each select="bookstore/book">
<tr>
    <td><xsl:value-of select="title"/></td>
    <td><xsl:value-of select="author"/></td>
    <td><xsl:value-of select="year"/></td>
    <td><xsl:value-of select="price"/></td>
</tr>
</xsl:for-each>

</table>

</body>
</html>

</xsl:template>
</xsl:stylesheet>