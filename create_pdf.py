import pymupdf

src = pymupdf.open("le24c.pdf")

doc1 = pymupdf.open()
doc1.insert_pdf(src, from_page=0, to_page=4)
doc1.save("./doc/document1.pdf")

doc2 = pymupdf.open()
doc2.insert_pdf(src, from_page=5, to_page=8)
doc2.save("./doc/document2.pdf")

doc2 = pymupdf.open()
doc2.insert_pdf(src, from_page=9, to_page=11)
doc2.save("./doc/document3.pdf")

doc2 = pymupdf.open()
doc2.insert_pdf(src, from_page=12, to_page=15)
doc2.save("./doc/document4.pdf")

src.close()
doc1.close()
doc2.close()