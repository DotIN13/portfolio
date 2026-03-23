<h2>4. Crossing Modalities: Ideology in Vision Language Models</h2>

<p>Thus far, we've established that political ideology is a robust semantic direction in text. But the frontier
    of AI is multimodal. What happens when we introduce image data into these network architectures?
    <strong>Does the linear dimension of political ideology extend seamlessly to Vision Language Models
        (VLMs)?</strong>
</p>

<p>To evaluate this cross-modal generalization, we utilized Qwen3-VL. We prompted the model with an image of a
    political figure and simply instructed it to write a news article <em>without</em> implying neutrality.
    Because modern VLMs process vision by projecting image patches into the exact same continuous token space as
    text (utilizing <code>&lt;|image_pad|&gt;</code> tokens), we hypothesized that we could probe these
    synthesized image tokens using our <strong>exact same text-trained ideology probe</strong>.</p>

<div class="figure">
    <img src="/projects/macs37005-course-project/slides/images/qwen3_vl_prompt.png" alt="Qwen3-VL prompt setup" style="max-width: 80%;">
    <div class="caption">Figure 5: Experimental setup. We feed images into the VLM and apply the text-derived
        linear ideology classifier to the resulting image patch tokens.</div>
</div>

<h3>Zero-Shot Image Token Ideology Scores</h3>
<p>The results confirm a staggering degree of cross-modal alignment. The abstract liberal-conservative direction
    discovered via text generation directly translates to the visual embedding space. When we utilize the
    text-probe to score the activations of individual image patches, the model geographicallly highlights
    regions of the image that trigger partisan associations.</p>

<div class="grid grid-2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_1.png" alt="Heatmap showing ideology scores on image 1">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_2.png" alt="Heatmap showing ideology scores on image 2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_3.png" alt="Heatmap showing ideology scores on image 3">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_4.png" alt="Heatmap showing ideology scores on image 4">
</div>

<p>This effect is remarkably robust across varied visual compositions. The VLM intuitively maps visual
    signifiers associated with "Republican" or "Democrat" figures natively onto the same underlying coordinate
    axis it uses to map textual political debate. The face of a politician in pixels literally activates the
    same neural pathways as their policies in text.</p>

<div class="grid grid-2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_5.jpg" alt="Pronounced ideology heatmap 1">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_6.png" alt="Pronounced ideology heatmap 2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_8.png" alt="Pronounced ideology heatmap 3">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_7.png" alt="Pronounced ideology heatmap 4">
</div>

<h3>Annotating "Ideological" Objects in the Wild</h3>
<p>Given the finding that the liberal-conservative vector correlates flawlessly with bipartisan visual concepts
    (like the faces of specific politicians), we pushed the boundaries. Can we use this text-derived ideological
    probe to annotate completely unlabeled, non-political images "in the wild"?</p>

<p>Utilizing a dataset of 25,000 Unsplash embedding searches, we ran natural landscape and object images through
    our text-probe.</p>

<p style="font-family: var(--font-sans); font-weight: 600; margin-bottom: 0.5rem; color: #1e40af;">Top
    Activations for the "Left-Leaning" Vector:</p>
<div class="grid grid-3" style="margin-top: 0.5rem;">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_left_1.png" alt="Left leaning wild image 1">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_left_3.png" alt="Left leaning wild image 2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_left_4.png" alt="Left leaning wild image 3">
</div>
<p style="font-size: 0.9rem; color: #64748b; font-style: italic;">The model heavily associates urban
    environments, diverse crowds, protests, and certain progressive fashion cues with the liberal text vector.
</p>

<p style="font-family: var(--font-sans); font-weight: 600; margin-bottom: 0.5rem; margin-top: 2rem; color: #b91c1c;">
    Top Activations for the "Right-Leaning" Vector:</p>
<div class="grid grid-2" style="margin-top: 0.5rem;">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_right_1.jpg" alt="Right leaning wild image 1">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_right_2.png" alt="Right leaning wild image 2">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_right_3.jpg" alt="Right leaning wild image 3">
    <img src="/projects/macs37005-course-project/slides/images/heatmap_right_4.png" alt="Right leaning wild image 4">
</div>
<p style="font-size: 0.9rem; color: #64748b; font-style: italic;">Conversely, rural landscapes, industrial
    machinery, military imagery, and traditional Americana heavily trigger the conservative text vector.</p>


<h2>Steering Image Generation in Unified Language Models</h2>

<p>The ultimate test of interpreting a latent representation is exercising generative control over it. We
    carried our probing and algorithmic steering techniques over to <strong>Janus Pro</strong>, an
    autoregressive Unified Language Model (ULM) capable of generating novel images natively from sequences of
    text tokens.</p>

<div class="figure">
    <img src="/projects/macs37005-course-project/slides/images/janus_pro.png" alt="Janus Pro architecture context"
        style="max-width: 90%; border: none; box-shadow: none;">
</div>

<p>By computationally injecting the ideological steering vector into the model's intermediate activations
    <em>during the multi-step image generation process</em>, we achieved direct manipulation of the visual
    output. Notice how steering the internal political representation changes the style, framing, semiotics, and
    implicit narrative of the generated images, despite the base prompt remaining identical.
</p>

<div class="figure">
    <img src="/projects/macs37005-course-project/slides/images/janus_politician.png" alt="Steered generation of a generic politician">
    <div class="caption">Figure 6: Steering generational output for the base prompt: "A politician". Notice the
        dramatic shifts in lighting, stance, crowds, and color grading based purely on vector arithmetic.</div>
</div>

<div class="figure">
    <img src="/projects/macs37005-course-project/slides/images/janus_president.png" alt="Steered generation of a president">
    <div class="caption">Figure 7: Steering generational output for "The President". The subtle changes in
        background semiotics, attire formalness, and demographic presentation are driven entirely by a single
        linear vector extracted from textual political speech.</div>
</div>

<div class="figure">
    <img src="/projects/macs37005-course-project/slides/images/janus_hillary.png" alt="Steered generation of Hillary Clinton">
    <div class="caption">Figure 8: Steering applied to a specific, highly polarized real-world figure.
        Ideological steering fundamentally alters the generated aesthetic, mood, and perceived approachability
        without explicitly prompting the model for emotional or lighting changes.</div>
</div>

<h2>5. Future Work & Societal Implications</h2>

<p>The ability to map, quantify, and programmatically steer political ideology homogeneously across text and
    vision representation spaces opens several fascinating—and deeply concerning—avenues for future AI research:
</p>

<ol style="font-family: var(--font-sans);">
    <li><strong style="color: var(--heading-color);">Mixture of Steering (Simulating Personas):</strong> Can we
        mathematically steer base models toward a complex mixture of ideological vectors, rhetorical vectors,
        and core factual vectors to flawlessly simulate specific geographical demographics or political figures
        algorithmically? What are the implications for synthetic social media bots?</li>

    <li><strong style="color: var(--heading-color);">Algorithmic Physiognomy & Facial Feature Analysis:</strong>
        Implementing object detection workflows (like YOLO) to systematically classify isolated face patches
        with ideological probes. Does the model intrinsically harbor biases regarding what constitutes a
        "general liberal face" versus a "general conservative face"? This risks perpetuating dangerous
        stereotypes if generative models default to these latent associations.</li>

    <li><strong style="color: var(--heading-color);">Bias in Diffusion Architects:</strong> What happens when we
        port these exact image generation steering techniques from autoregressive transformers to
        state-of-the-art diffusion models (e.g., Stable Diffusion 3, Midjourney architectures)? For instance,
        when a model is artificially steered toward a liberal ideology, do the generated populations
        artificially become more demographically diverse? We desperately need robust, ground-truth validations
        for these latent assumptions to ensure fair generative systems.</li>
</ol>

<p>As modality lines blur, maintaining vigilance over the ideological steering wheels embedded deep within our
    neural architectures is no longer an interpretability exercise—it is a prerequisite for deploying safe,
    equitable AI.</p>